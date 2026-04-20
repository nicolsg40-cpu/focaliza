export interface FormResponse {
  // Section 1: Quién soy
  nombreCompleto?: string;
  fechaNacimiento?: string;
  correoElectronico?: string;
  whatsapp?: string;
  departamento?: string;
  municipio?: string;
  zona?: 'Rural' | 'Urbana';
  identidadGenero?: string;
  identidadGeneroOtro?: string;
  pertenenciaGrupos?: string[];
  pertenenciaGruposOtro?: string;
  tipoDiscapacidad?: string[];
  nivelEstudios?: string;
  situacionActual?: string;
  situacionActualOtra?: string;

  // Section 2: Cómo me conecto
  conexionInternet?: string[];
  calidadInternet?: string;
  dispositivos?: string[];
  dispositivosUso?: string;
  pagoInternet?: string;

  // Section 3: Habilidades y Trayectoria
  nivelHabilidadesDigitales?: string;
  capacidadBuscarInformacion?: number;
  capacidadUsarHerramientas?: number;
  capacidadProtegerDatos?: number;
  usoIA?: boolean;
  usoIADetalle?: string[];
  usoPrincipalInternet?: string[];
  deseosInternet?: string[];
  cursoTemasDigitales?: boolean;
  cursoTemasDigitalesDetalle?: string;

  // 3A: Empleabilidad
  areasCertificacionTIC?: string[];
  areasCertificacionTICOtra?: string;
  interesTrabajoTech?: string;

  // 3B: Emprendimiento
  tieneEmprendimientoDigital?: string;
  nombreEmprendimientoDigital?: string;
  temaEmprendimientoDigital?: string[];
  temaEmprendimientoDigitalOtro?: string;
  focoEmprendimientoDigital?: string[];
  barrerasEmprendimientoDigital?: string[];
  barrerasEmprendimientoDigitalOtra?: string;
  objetivoEmprendimientoDigital?: string;
  redesEmprendimientoDigital?: string;

  // Section 4: Política
  problemasInternetAccion?: string;
  usoRedesAcciones?: string[];
  participacionCiudadanaPrevia?: string;
  perteneceRedJuvenil?: boolean;
  queRedJuvenil?: string;
  temasInteresPoliticaDigital?: string[];
  temasInteresPoliticaDigitalOtro?: string;
  formaContribucionPoliticaDigital?: string[];
  formaContribucionPoliticaDigitalOtra?: string;

  // Metadata/Legacy fields
  submittedAt?: any;
}

export type QuestionType = 
  | 'text' 
  | 'date' 
  | 'email' 
  | 'tel' 
  | 'select' 
  | 'multi-select' 
  | 'boolean'
  | 'scale'
  | 'message';

export interface Question {
  id: keyof FormResponse | string;
  text: string | ((data: FormResponse) => string);
  type: QuestionType;
  options?: string[];
  placeholder?: string;
  required?: boolean;
  condition?: (data: FormResponse) => boolean;
  validation?: (value: any) => string | null;
  feedback?: {
    correct: string;
    incorrect: string;
    answer: any;
  };
}
