export interface FormResponse {
  nombreCompleto?: string;
  fechaNacimiento?: string;
  correoElectronico?: string;
  whatsapp?: string;
  departamento?: string;
  municipio?: string;
  zona?: 'Rural' | 'Urbana';
  identidadGenero?: string;
  gruposComunidades?: string[];
  tipoDiscapacidad?: string[];
  conexionInternet?: string[];
  calidadInternet?: string;
  dispositivos?: string[];
  usoDispositivos?: string;
  nivelEstudios?: string;
  situacionActual?: string;
  cursosDigitales?: boolean;
  queCursos?: string;
  interesTrabajoTech?: string;
  lineasInteres?: string[];
  // Empleabilidad
  certificacionesEmpleabilidad?: string[];
  // Emprendimiento
  tieneEmprendimiento?: string;
  nombreEmprendimiento?: string;
  temaEmprendimiento?: string[];
  etapaEmprendimiento?: string;
  enfoqueEmprendimiento?: string[];
  barrerasEmprendimiento?: string[];
  objetivoEmprendimiento?: string;
  enlacesEmprendimiento?: string;
  // Política
  participacionPrevia?: string;
  perteneceRedJuvenil?: string;
  queRedJuvenil?: string;
  temasInteresPolitica?: string[];
  formaContribucionPolitica?: string[];
}

export type QuestionType = 
  | 'text' 
  | 'date' 
  | 'email' 
  | 'tel' 
  | 'select' 
  | 'multi-select' 
  | 'boolean'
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
