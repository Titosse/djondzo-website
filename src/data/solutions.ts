import {
  BadgeDollarSign,
  BookOpenCheck,
  CalendarCheck2,
  GraduationCap,
  LibraryBig,
  MessageCircleMore,
  School,
  Smartphone,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { solutionSlugs, type SolutionId } from "@/i18n/routing";

export type Solution = {
  id: SolutionId;
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  icon: LucideIcon;
  features: { title: string; description: string }[];
  outcomes: string[];
  audience: string;
  keywords: string[];
};

const icons: Record<SolutionId, LucideIcon> = {
  "for-schools": BookOpenCheck,
  "academic-management": GraduationCap,
  "financial-management": BadgeDollarSign,
  attendance: CalendarCheck2,
  library: LibraryBig,
  teachers: School,
  students: UsersRound,
  "mobile-app": Smartphone,
  whatsapp: MessageCircleMore,
};

const pt = {
  "for-schools": {
    eyebrow: "Para escolas",
    title: "Um sistema que separa responsabilidades sem separar os dados.",
    description: "Cada perfil vê o que precisa, enquanto a escola trabalha sobre uma base comum de informação.",
    intro: "O Djondzo foi estruturado para administração, pedagógico, secretaria, contabilidade, professores, bibliotecário e alunos.",
    features: [
      ["Administração", "Visão geral, configurações, utilizadores, indicadores e relatórios."],
      ["Secretaria", "Alunos, matrículas, turmas, renovação e processos administrativos."],
      ["Pedagógico", "Acompanhamento académico, pautas, assiduidade e transições."],
      ["Contabilidade", "Recebimentos, despesas, salários, caixa e controlo financeiro."],
    ],
    outcomes: ["Perfis separados por responsabilidade.", "Dados isolados por escola na arquitectura multi-instituição.", "Web, aplicação móvel e automações ligados à mesma operação."],
    audience: "Escolas, colégios e instituições de ensino.",
    keywords: ["sistema de gestão escolar Moçambique", "software para escolas Moçambique", "gestão escolar online"],
  },
  "academic-management": {
    eyebrow: "Gestão académica",
    title: "Turmas, disciplinas, notas e pautas no mesmo fluxo.",
    description: "Organize as rotinas pedagógicas e acompanhe a informação académica sem depender de ficheiros soltos.",
    intro: "O Djondzo liga turmas, disciplinas, professores, avaliações, pautas, tarefas e conteúdos no mesmo registo escolar.",
    features: [
      ["Turmas e disciplinas", "Organização por classe, turma, turno, sala, disciplina e ano lectivo."],
      ["Notas e avaliações", "Lançamento de notas com regras de avaliação configuradas pela escola."],
      ["Pautas", "Consulta e exportação de pautas trimestrais, anuais e mapas académicos."],
      ["Tarefas e conteúdos", "Publicação de tarefas, materiais e conteúdos associados às turmas."],
    ],
    outcomes: ["Menos duplicação de informação entre secretaria, pedagógico e professores.", "Histórico académico organizado por aluno e ano lectivo.", "Dados preparados para relatórios e acompanhamento pedagógico."],
    audience: "Direcção, pedagógico, secretaria e professores.",
    keywords: ["gestão académica escolar", "notas escolares", "pautas escolares"],
  },
  "financial-management": {
    eyebrow: "Gestão financeira",
    title: "Mensalidades, pagamentos e caixa com ligação ao aluno.",
    description: "Acompanhe cobranças, pagamentos, recibos, despesas e informação financeira sem separar o financeiro da realidade escolar.",
    intro: "Cada movimento financeiro pode ser acompanhado dentro do contexto da escola: mensalidades, pagamentos, faturas, despesas, recebimentos e relatórios.",
    features: [
      ["Mensalidades", "Cobranças por aluno com acompanhamento de estado, valores pendentes e pagamentos."],
      ["Recebimentos", "Registo de pagamentos e emissão dos documentos associados ao recebimento."],
      ["Despesas e caixa", "Saídas organizadas para apoiar o controlo financeiro diário."],
      ["Folha salarial", "Acompanhamento de salários de professores e funcionários da escola."],
    ],
    outcomes: ["Visão mais clara do que foi cobrado, recebido e ainda está pendente.", "Ligação entre a secretaria que recebe e a contabilidade que acompanha.", "Relatórios financeiros baseados nos movimentos registados."],
    audience: "Administração, secretaria e contabilidade.",
    keywords: ["mensalidades escolares", "pagamentos escolares", "contabilidade escolar"],
  },
  attendance: {
    eyebrow: "Assiduidade",
    title: "Presenças e faltas acompanhadas por turma e disciplina.",
    description: "Registe a assiduidade e dê ao pedagógico uma visão clara sobre o cumprimento dos registos.",
    intro: "O professor regista a presença da turma e a equipa pedagógica acompanha os dados por aluno, turma, disciplina e data.",
    features: [
      ["Registo por aula", "Presenças associadas à turma, disciplina, professor e data."],
      ["Mapa de faltas", "Consulta do histórico e exportação de informação para acompanhamento."],
      ["Controlo pedagógico", "Identificação de turmas ou disciplinas sem registo de assiduidade."],
      ["Visão do aluno", "Consulta de presença e histórico no espaço destinado ao aluno."],
    ],
    outcomes: ["Menos registos dispersos.", "Acompanhamento pedagógico com dados por disciplina.", "Histórico de presenças disponível para consulta."],
    audience: "Professores, pedagógico, administração e alunos.",
    keywords: ["assiduidade escolar", "controlo de faltas", "presença alunos"],
  },
  library: {
    eyebrow: "Mediateca",
    title: "Catálogo, exemplares, empréstimos e reservas.",
    description: "Organize a biblioteca escolar e permita que alunos e professores consultem e reservem livros.",
    intro: "A Mediateca do Djondzo junta catálogo, localização física, exemplares, empréstimos, reservas e regras de utilização.",
    features: [
      ["Catálogo", "Pesquisa por livro, autor, edição e localização física."],
      ["Exemplares", "Controlo individual dos exemplares e do seu estado de disponibilidade."],
      ["Empréstimos", "Registo de entrega, prazo, devolução e renovação."],
      ["Reservas", "Alunos e professores podem solicitar reservas pelos seus próprios espaços."],
    ],
    outcomes: ["Biblioteca ligada aos utilizadores já existentes no sistema.", "Menos controlo manual de livros emprestados.", "Consulta do acervo antes de deslocar-se à mediateca."],
    audience: "Bibliotecário, alunos, professores e administração.",
    keywords: ["mediateca escolar", "biblioteca escolar digital", "empréstimo de livros"],
  },
  teachers: {
    eyebrow: "Portal do professor",
    title: "O trabalho lectivo reunido num único espaço.",
    description: "Turmas, disciplinas, notas, assiduidade, tarefas e materiais disponíveis para o professor.",
    intro: "O portal do professor concentra rotinas que normalmente ficam espalhadas entre cadernetas, folhas de cálculo e mensagens.",
    features: [
      ["Turmas atribuídas", "Consulta das turmas e disciplinas leccionadas."],
      ["Notas e pautas", "Lançamento e consulta de avaliações dentro das regras da escola."],
      ["Assiduidade", "Registo de presenças e faltas directamente na turma e disciplina."],
      ["Tarefas e conteúdos", "Publicação de actividades, materiais e acompanhamento das submissões."],
    ],
    outcomes: ["Menos troca de ficheiros entre professor e pedagógico.", "Dados lectivos ligados directamente à turma e disciplina.", "Rotinas do professor acessíveis num único portal."],
    audience: "Professores e equipa pedagógica.",
    keywords: ["portal do professor", "lançamento de notas", "caderneta digital"],
  },
  students: {
    eyebrow: "Portal do aluno",
    title: "Informação escolar disponível sem depender da secretaria.",
    description: "O aluno consulta notas, tarefas, presenças, horário, financeiro e recursos disponíveis.",
    intro: "O Djondzo dá ao aluno um espaço próprio, ligado ao seu registo escolar e à sua turma.",
    features: [
      ["Notas", "Consulta das avaliações e do resumo académico."],
      ["Calendário e horário", "Acompanhamento das aulas e actividades da turma."],
      ["Tarefas", "Consulta de actividades, prazos, conteúdos e estado de submissão."],
      ["Financeiro e biblioteca", "Consulta de cobranças pendentes e acesso aos recursos da biblioteca."],
    ],
    outcomes: ["O aluno consulta informação sem solicitar cada dado à secretaria.", "Maior clareza sobre tarefas, avaliações e situação financeira.", "Acesso web e móvel de acordo com o perfil."],
    audience: "Alunos e equipas que os acompanham.",
    keywords: ["portal do aluno", "aplicativo escolar aluno", "notas aluno online"],
  },
  "mobile-app": {
    eyebrow: "Aplicação móvel",
    title: "O Djondzo também acompanha o aluno no telefone.",
    description: "Uma aplicação dedicada ao acesso rápido às principais informações do dia escolar.",
    intro: "A aplicação móvel foi organizada para o aluno consultar o que precisa com poucos passos.",
    features: [
      ["Início", "Resumo com indicadores académicos, tarefas e informações do dia."],
      ["Calendário", "Horário semanal, aulas e acompanhamento de presenças."],
      ["Tarefas e notas", "Actividades, conteúdos, biblioteca e resultados académicos."],
      ["Financeiro e perfil", "Consulta de faturas pendentes e gestão dos dados do perfil."],
    ],
    outcomes: ["Acesso rápido às informações mais consultadas pelo aluno.", "Experiência pensada para uso móvel.", "Mesma base de dados do sistema escolar."],
    audience: "Alunos, com expansão prevista para outros perfis.",
    keywords: ["app escolar", "aplicativo para alunos", "Djondzo mobile"],
  },
  whatsapp: {
    eyebrow: "Comunicação",
    title: "Notificações ligadas ao que acontece no sistema.",
    description: "Use eventos do Djondzo para apoiar a comunicação com os utilizadores e encarregados.",
    intro: "As notificações podem acompanhar credenciais, notas, tarefas, mensalidades, prazos e confirmação de pagamentos.",
    features: [
      ["Credenciais", "Fluxo de envio e reemissão de credenciais de acesso."],
      ["Académico", "Avisos relacionados com notas, tarefas e prazos lectivos."],
      ["Financeiro", "Mensagens associadas a mensalidades e confirmação de pagamentos."],
      ["Fila de envio", "Processamento controlado para não bloquear as operações do sistema."],
    ],
    outcomes: ["Comunicação baseada em eventos reais do sistema.", "Menos necessidade de avisos manuais repetitivos.", "Histórico operacional do processamento das mensagens."],
    audience: "Administração, secretaria, professores, alunos e encarregados.",
    keywords: ["WhatsApp escolar", "notificação escolar WhatsApp", "comunicação escola encarregado"],
  },
} as const;

const en = {
  "for-schools": {
    eyebrow: "For schools",
    title: "A system that separates responsibilities without separating data.",
    description: "Each role sees what it needs while the school works from one shared information base.",
    intro: "Djondzo is structured for administration, academic staff, the school office, finance, teachers, librarians and students.",
    features: [
      ["Administration", "Overview, settings, users, indicators and reports."],
      ["School office", "Students, enrollment, classes, renewals and administrative processes."],
      ["Academic team", "Academic follow-up, reports, attendance and year transitions."],
      ["Finance", "Receipts, expenses, payroll, cash and financial control."],
    ],
    outcomes: ["Roles separated by responsibility.", "Data isolated by school in a multi-institution architecture.", "Web, mobile app and automations connected to the same operation."],
    audience: "Schools, colleges and education institutions.",
    keywords: ["school management system Mozambique", "school software Mozambique", "online school management"],
  },
  "academic-management": {
    eyebrow: "Academic management",
    title: "Classes, subjects, grades and reports in one workflow.",
    description: "Organize academic routines and follow student performance without relying on disconnected files.",
    intro: "Djondzo connects classes, subjects, teachers, assessments, reports, tasks and learning content in the same school record.",
    features: [
      ["Classes and subjects", "Organization by grade, class group, shift, room, subject and school year."],
      ["Grades and assessments", "Grade entry based on assessment rules configured by the school."],
      ["Academic reports", "View and export term, annual and other academic reports."],
      ["Tasks and content", "Publish tasks, materials and content associated with classes."],
    ],
    outcomes: ["Less duplicated information between the school office, academic team and teachers.", "Academic history organized by student and school year.", "Data ready for reports and academic follow-up."],
    audience: "School leadership, academic staff, school office and teachers.",
    keywords: ["academic management", "school grades", "academic reports"],
  },
  "financial-management": {
    eyebrow: "Financial management",
    title: "School fees, payments and cash flow connected to the student.",
    description: "Track charges, payments, receipts, expenses and financial information without separating finance from school operations.",
    intro: "Every financial movement can be followed within the school's context: fees, payments, invoices, expenses, receipts and reports.",
    features: [
      ["School fees", "Student charges with status, pending balances and payment tracking."],
      ["Receipts", "Record payments and issue the documents associated with each receipt."],
      ["Expenses and cash", "Organized outflows to support daily financial control."],
      ["Payroll", "Track salaries for teachers and other school staff."],
    ],
    outcomes: ["A clearer view of what was charged, received and is still pending.", "A direct link between the school office and finance.", "Financial reports based on movements recorded in the system."],
    audience: "Administration, school office and finance.",
    keywords: ["school fee management", "school payments", "school finance"],
  },
  attendance: {
    eyebrow: "Attendance",
    title: "Attendance tracked by class and subject.",
    description: "Record attendance and give academic staff a clear view of whether records are being completed.",
    intro: "Teachers record attendance while academic staff follow the data by student, class, subject and date.",
    features: [
      ["Lesson attendance", "Attendance linked to class, subject, teacher and date."],
      ["Absence reports", "View history and export information for follow-up."],
      ["Academic oversight", "Identify classes or subjects where attendance has not been recorded."],
      ["Student view", "Students can review their attendance and history."],
    ],
    outcomes: ["Fewer scattered attendance records.", "Academic follow-up with subject-level data.", "Attendance history available for consultation."],
    audience: "Teachers, academic staff, administration and students.",
    keywords: ["school attendance", "absence tracking", "student attendance"],
  },
  library: {
    eyebrow: "Library",
    title: "Catalogue, copies, loans and reservations.",
    description: "Organize the school library and let students and teachers search and reserve books.",
    intro: "Djondzo's Library brings together the catalogue, physical locations, copies, loans, reservations and usage rules.",
    features: [
      ["Catalogue", "Search by title, author, edition and physical location."],
      ["Copies", "Track individual copies and their availability status."],
      ["Loans", "Record checkout, due date, return and renewal."],
      ["Reservations", "Students and teachers can request reservations from their own accounts."],
    ],
    outcomes: ["The library uses the same users already registered in the system.", "Less manual tracking of borrowed books.", "Users can check the collection before visiting the library."],
    audience: "Librarians, students, teachers and administration.",
    keywords: ["school library", "digital school library", "book loans"],
  },
  teachers: {
    eyebrow: "Teacher portal",
    title: "Teaching work brought together in one place.",
    description: "Classes, subjects, grades, attendance, tasks and materials available to teachers.",
    intro: "The teacher portal brings together routines that are often spread across grade books, spreadsheets and messaging groups.",
    features: [
      ["Assigned classes", "View the classes and subjects assigned to the teacher."],
      ["Grades and reports", "Enter and review assessments according to school rules."],
      ["Attendance", "Record presence and absences directly for a class and subject."],
      ["Tasks and content", "Publish activities and materials and follow submissions."],
    ],
    outcomes: ["Less file exchange between teachers and academic staff.", "Teaching data connected directly to class and subject.", "Teacher routines accessible from one portal."],
    audience: "Teachers and academic teams.",
    keywords: ["teacher portal", "grade entry", "digital gradebook"],
  },
  students: {
    eyebrow: "Student portal",
    title: "School information available without depending on the school office.",
    description: "Students can check grades, tasks, attendance, timetable, finance and available resources.",
    intro: "Djondzo gives each student a dedicated space connected to their school record and class.",
    features: [
      ["Grades", "View assessments and the academic summary."],
      ["Calendar and timetable", "Follow classes and activities for the student's class."],
      ["Tasks", "View activities, deadlines, content and submission status."],
      ["Finance and library", "View pending charges and access library resources."],
    ],
    outcomes: ["Students can find information without asking the school office for every detail.", "Clearer access to tasks, assessments and financial status.", "Web and mobile access according to role."],
    audience: "Students and the teams that support them.",
    keywords: ["student portal", "student school app", "online student grades"],
  },
  "mobile-app": {
    eyebrow: "Mobile app",
    title: "Djondzo also follows the student on their phone.",
    description: "A dedicated app for quick access to the most important information in the school day.",
    intro: "The mobile app is designed so students can find what they need in a few steps.",
    features: [
      ["Home", "A summary with academic indicators, tasks and information for the day."],
      ["Calendar", "Weekly timetable, classes and attendance tracking."],
      ["Tasks and grades", "Activities, content, library and academic results."],
      ["Finance and profile", "View pending invoices and manage profile information."],
    ],
    outcomes: ["Quick access to the information students check most often.", "An experience designed for mobile use.", "The same database used by the school management system."],
    audience: "Students, with future expansion to other roles.",
    keywords: ["school app", "student mobile app", "Djondzo mobile"],
  },
  whatsapp: {
    eyebrow: "Communication",
    title: "Notifications connected to what happens in the system.",
    description: "Use Djondzo events to support communication with users and guardians.",
    intro: "Notifications can follow credentials, grades, tasks, school fees, deadlines and payment confirmations.",
    features: [
      ["Credentials", "Flows for sending and reissuing access credentials."],
      ["Academic", "Notices related to grades, tasks and academic deadlines."],
      ["Finance", "Messages related to school fees and payment confirmations."],
      ["Delivery queue", "Controlled processing so messaging does not block operations."],
    ],
    outcomes: ["Communication based on real system events.", "Less repetitive manual messaging.", "Operational history for message processing."],
    audience: "Administration, school office, teachers, students and guardians.",
    keywords: ["school WhatsApp", "school notifications", "guardian communication"],
  },
} as const;

const content = { pt, en } as const;

export function getSolutions(locale: Locale): Solution[] {
  return (Object.keys(solutionSlugs) as SolutionId[]).map((id) => {
    const item = content[locale][id];
    return {
      id,
      slug: solutionSlugs[id][locale],
      icon: icons[id],
      eyebrow: item.eyebrow,
      title: item.title,
      description: item.description,
      intro: item.intro,
      features: item.features.map(([title, description]) => ({ title, description })),
      outcomes: [...item.outcomes],
      audience: item.audience,
      keywords: [...item.keywords],
    };
  });
}

export function getSolutionBySlug(locale: Locale, slug: string) {
  return getSolutions(locale).find((solution) => solution.slug === slug) ?? null;
}
