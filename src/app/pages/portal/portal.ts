import { ChangeDetectionStrategy, Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService, OrdenPortal } from '../../core/api.service';
import { CasillaSoporte, CategoriaSoporte } from '../../core/models';
import { ACEPTA_ANEXOS, MAX_ANEXOS, MAX_MB_ENVIO, mensajeError, revisarAnexo, revisarArchivo } from '../../core/errores';

/** Un archivo que el profesional ya mandó, tal como lo ve él en el portal. */
interface ArchivoPrevio {
  id: string;
  nombre: string;
  url: string;
  subidoEn: string;
}

interface UploadSlot {
  key: CategoriaSoporte;
  label: string;
  /** Lo elegido y todavía sin enviar. Uno solo, salvo en las casillas `multiple`. */
  files: File[];
  /** Los anexos: varios archivos, que se van sumando, y también carpetas ZIP. */
  multiple: boolean;
  /**
   * VER-04 · La casilla está cerrada porque ese documento ya se aceptó. No se
   * esconde: el profesional tiene que poder ver lo que mandó y comprobar que
   * está bien; lo que no puede es reemplazarlo.
   */
  bloqueada: boolean;
  /**
   * Se puede enviar sin ella (el registro fotográfico, 30-sep-2026). Solo en la
   * entrega inicial: si el administrador la devolvió, se pidió por algo.
   */
  opcional: boolean;
  /** Basta una de las casillas del mismo grupo. En una corrección no aplica. */
  grupo: string | null;
  /** Lo que ya hay cargado en esta casilla. */
  previos: ArchivoPrevio[];
}

@Component({
  selector: 'app-portal',
  imports: [],
  templateUrl: './portal.html',
  styleUrl: './portal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortalComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly aceptaAnexos = ACEPTA_ANEXOS;
  protected readonly sent = signal(false);
  protected readonly sending = signal(false);
  protected readonly info = signal<OrdenPortal | null>(null);
  protected readonly error = signal<string | null>(null);
  private token = '';

  protected readonly slots = signal<UploadSlot[]>([]);

  /** VER-04 · ¿Se llegó aquí desde un correo de rechazo? */
  protected readonly enSubsanacion = computed(
    () => (this.info()?.soportes_rechazados?.length ?? 0) > 0,
  );

  /**
   * SUP-05 · Ya entregó y nadie le ha devuelto nada: el enlace queda de solo
   * lectura hasta que el administrador decida.
   *
   * Volver a abrirlo es un gesto normal —el profesional quiere comprobar qué
   * mandó—, así que en vez de un error se le enseña lo que envió. El servidor
   * aplica la misma regla; esto evita elegir archivos para nada.
   */
  protected readonly enRevision = computed(
    () => this.info()?.estado === 'EJECUTADA' && !this.enSubsanacion(),
  );

  /** La visita se cerró: el administrador aceptó los soportes. */
  protected readonly cerrada = computed(() => this.info()?.estado === 'FINALIZADA');

  /** ¿Se puede subir algo hoy? */
  protected readonly puedeSubir = computed(() => !this.enRevision() && !this.cerrada());

  /** Todo lo que ya envió, en orden de casilla, para la vista de solo lectura. */
  protected readonly entregados = computed(
    () => this.slots().flatMap((s) => s.previos.map((p) => ({ ...p, casilla: s.label }))),
  );
  /**
   * Casillas abiertas que todavía no tienen archivo elegido.
   *
   * El envío va completo SIEMPRE, no solo al corregir: mandar uno de los tres
   * documentos dejaba la orden en tierra de nadie —el administrador la ve
   * ejecutada, la abre para revisar y faltan dos, sin nadie a quien
   * reclamárselos porque el enlace ya se cerró—. El servidor lo exige igual;
   * esto es para no descubrirlo después de subir.
   */
  protected readonly faltantes = computed(() => {
    const abiertas = this.slots().filter((s) => !s.bloqueada && !s.opcional);
    const grupos = new Map<string, UploadSlot[]>();
    for (const s of abiertas) grupos.set(s.grupo ?? s.key, [...(grupos.get(s.grupo ?? s.key) ?? []), s]);
    return [...grupos.values()]
      .filter((g) => !g.some((s) => s.files.length))
      .map((g) => g.map((s) => s.label).join(' o '));
  });

  protected readonly puedeEnviar = computed(() => this.faltantes().length === 0);

  /** 'el acta y la lista de asistencia' — para decir qué falta sin listar claves. */
  protected faltantesTexto(): string {
    const nombres = this.faltantes();
    if (nombres.length <= 1) return nombres[0] || '';
    return `${nombres.slice(0, -1).join(', ')} y ${nombres[nombres.length - 1]}`;
  }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') || '';
    if (!this.isBrowser) return;
    if (!this.token) {
      this.error.set('Enlace inválido: falta el token de la orden.');
      return;
    }
    this.cargar();
  }

  /**
   * Trae la orden y reconstruye las casillas.
   *
   * Las casillas —cuál se puede tocar, qué archivo cuelga de cada una— las
   * decide el servidor a partir de lo que el administrador devolvió; armarlas
   * desde lo que se acaba de enviar sería adivinarlo.
   */
  private cargar(): void {
    this.api.publicSupport(this.token).subscribe({
      next: (r) => {
        this.info.set(r.data);
        this.slots.set(this.armarSlots(r.data));
      },
      error: (err) => this.error.set(mensajeError(err, 'No se pudo cargar la orden.')),
    });
  }

  private armarSlots(data: OrdenPortal): UploadSlot[] {
    const casillas = data.casillas?.length
      ? data.casillas
      : ([
          { clave: 'acta', etiqueta: 'Acta de visita firmada' },
          { clave: 'asistencia', etiqueta: 'Lista de asistencia' },
          { clave: 'evidencias', etiqueta: 'Registro fotográfico / evidencias', opcional: true },
        ] as CasillaSoporte[]);
    const devueltas = data.soportes_rechazados;

    return casillas.map((c) => ({
      key: c.clave,
      label: c.etiqueta,
      files: [],
      multiple: c.clave === 'anexos',
      // Sin rechazo pendiente, todas abiertas (es la carga normal de la visita).
      bloqueada: !!devueltas && !devueltas.includes(c.clave),
      opcional: !!c.opcional && !devueltas?.length,
      grupo: devueltas?.length ? null : c.grupo ?? null,
      previos: (data.soportes_cargados || [])
        .filter((f) => (f.categoria || 'otros') === c.clave)
        .map((f) => ({
          id: f.id,
          nombre: f.nombre_archivo || f.nombre_original || 'documento',
          url: this.api.publicSupportFileUrl(this.token, f.id),
          subidoEn: f.subido_en ? new Date(f.subido_en).toLocaleDateString('es-CO') : '',
        })),
    }));
  }

  protected onFileSelected(key: string, event: Event): void {
    const input = event.target as HTMLInputElement;
    const elegidos = Array.from(input.files ?? []);
    // El input se limpia siempre: si el archivo se rechaza, volver a elegir el
    // MISMO (ya reducido de tamaño) tiene que disparar el evento otra vez.
    input.value = '';
    const slot = this.slots().find((s) => s.key === key);
    if (!elegidos.length || !slot) return;

    // Se comprueba aquí y no al enviar: en campo, con datos móviles, mandar 30
    // MB para que el servidor los rechace es un minuto perdido.
    for (const file of elegidos) {
      const problema = slot.multiple ? revisarAnexo(file) : revisarArchivo(file);
      if (problema) {
        this.error.set(problema);
        return;
      }
    }
    // Elegir dos veces el mismo archivo no lo duplica.
    const nuevos = elegidos.filter(
      (f) => !slot.files.some((x) => x.name === f.name && x.size === f.size && x.lastModified === f.lastModified),
    );
    const files = slot.multiple ? [...slot.files, ...nuevos] : [elegidos[0]];
    if (files.length > MAX_ANEXOS) {
      this.error.set(`Puede subir hasta ${MAX_ANEXOS} anexos. Si tiene más, júntelos en una carpeta ZIP.`);
      return;
    }
    const otros = this.slots().filter((s) => s.key !== key).flatMap((s) => s.files);
    const mb = [...otros, ...files].reduce((n, f) => n + f.size, 0) / (1024 * 1024);
    if (mb > MAX_MB_ENVIO) {
      this.error.set(
        `Entre todos, los archivos pesan ${mb.toFixed(1)} MB y el máximo por envío es ${MAX_MB_ENVIO} MB. ` +
        'Reduzca el peso de los más grandes (por ejemplo, escaneándolos en blanco y negro).',
      );
      return;
    }
    this.error.set(null);
    this.ponerArchivos(key, files);
  }

  protected quitarArchivo(key: string, indice: number): void {
    const slot = this.slots().find((s) => s.key === key);
    if (slot) this.ponerArchivos(key, slot.files.filter((_, i) => i !== indice));
  }

  private ponerArchivos(key: string, files: File[]): void {
    this.slots.update((slots) => slots.map((s) => (s.key === key ? { ...s, files } : s)));
  }

  protected send(): void {
    if (!this.puedeEnviar() || this.sending()) return;
    // Cada archivo viaja etiquetado con SU casilla. Antes se mandaban todos
    // juntos como 'files' y la casilla se perdía por el camino: el
    // administrador acababa viendo tres 'IMG_20260815_142233.jpg' sin saber
    // cuál era el acta.
    const archivos = this.slots()
      .flatMap((s) => s.files.map((file) => ({ categoria: s.key, file })));
    this.sending.set(true);
    this.error.set(null);
    this.api.uploadSupport(this.token, archivos).subscribe({
      next: () => {
        this.sending.set(false);
        this.sent.set(true);
      },
      error: (err) => {
        this.sending.set(false);
        this.error.set(mensajeError(err, 'No se pudieron enviar los soportes.'));
      },
    });
  }
}
