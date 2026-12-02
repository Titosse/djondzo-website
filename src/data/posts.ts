import type { Locale } from "@/i18n/config";
import { postSlugs, type PostId } from "@/i18n/routing";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  id: PostId;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  keywords: string[];
  sections: BlogSection[];
};

const pt = {
  "organize-school-fees": {
    title: "Como organizar mensalidades escolares sem depender de folhas soltas",
    description: "Um fluxo simples para ligar cobrança, recebimento, saldo do aluno e relatórios financeiros.",
    publishedAt: "2026-09-30", readingTime: "5 min", category: "Financeiro",
    keywords: ["mensalidades escolares", "gestão de propinas", "pagamentos escolares"],
    sections: [
      {
        heading: "O problema começa quando cada área controla uma parte",
        paragraphs: [
          "Quando a secretaria recebe pagamentos numa folha e a contabilidade mantém outro registo, a escola passa a depender de reconciliações manuais. O mesmo aluno pode aparecer como pago num local e pendente noutro.",
          "A solução não é apenas digitalizar a mesma folha. O fluxo deve ligar a cobrança ao aluno, o pagamento à cobrança e o movimento financeiro ao relatório.",
        ],
      },
      {
        heading: "Um fluxo que pode ser auditado",
        paragraphs: ["Cada mensalidade deve ter um valor, um período, um estado e um histórico de pagamentos. Quando existe pagamento parcial, o saldo pendente deve continuar visível até a liquidação."],
        bullets: ["Gerar a cobrança para o aluno.", "Registar o pagamento recebido.", "Actualizar o saldo da cobrança.", "Emitir o recibo correspondente.", "Reflectir a entrada no controlo financeiro."],
      },
      {
        heading: "O que muda para a escola",
        paragraphs: [
          "A secretaria deixa de informar a contabilidade por mensagens ou folhas separadas. As duas áreas consultam o mesmo movimento, mas cada uma trabalha com as permissões do seu perfil.",
          "No Djondzo, a gestão financeira é pensada para manter mensalidades, pagamentos, recebimentos e relatórios ligados ao registo do aluno.",
        ],
      },
    ],
  },
  "track-school-attendance": {
    title: "Como acompanhar assiduidade escolar de forma consistente",
    description: "O que deve ser registado para transformar a presença diária em informação útil para professores e pedagógico.",
    publishedAt: "2026-09-30", readingTime: "4 min", category: "Pedagógico",
    keywords: ["assiduidade escolar", "controlo de faltas", "presença de alunos"],
    sections: [
      {
        heading: "Presença precisa de contexto",
        paragraphs: [
          "Um registo de presença isolado diz pouco. Para ser útil, deve indicar pelo menos a data, a turma, a disciplina, o professor e o estado de cada aluno.",
          "Esse contexto permite distinguir uma ausência real de uma aula que simplesmente ainda não teve a assiduidade lançada.",
        ],
      },
      {
        heading: "O pedagógico também precisa acompanhar o registo",
        paragraphs: ["Além das faltas dos alunos, a escola precisa saber quais turmas e disciplinas não receberam o registo esperado. Esse controlo ajuda a corrigir lacunas antes de produzir relatórios."],
        bullets: ["Consultar presença por aluno.", "Filtrar por turma e disciplina.", "Identificar dias sem registo.", "Gerar mapas para acompanhamento."],
      },
      {
        heading: "Uma única fonte de informação",
        paragraphs: ["Quando professor, pedagógico e aluno consultam a mesma base de assiduidade, diminui a necessidade de transportar informação entre cadernos, ficheiros e relatórios manuais."],
      },
    ],
  },
  "school-system-centralization": {
    title: "O que um sistema de gestão escolar deve centralizar",
    description: "Uma visão prática das áreas que precisam conversar entre si para evitar duplicação de trabalho.",
    publishedAt: "2026-09-30", readingTime: "6 min", category: "Gestão escolar",
    keywords: ["sistema de gestão escolar", "software escolar", "digitalização de escolas"],
    sections: [
      {
        heading: "Não basta ter muitos módulos",
        paragraphs: [
          "Um sistema escolar torna-se útil quando os módulos usam a mesma informação. O aluno cadastrado pela secretaria deve ser o mesmo aluno que aparece na turma, na pauta, na assiduidade e no financeiro.",
          "Quando cada módulo funciona como uma ilha, a escola continua a repetir dados e a corrigir divergências.",
        ],
      },
      {
        heading: "As áreas que normalmente precisam estar ligadas",
        paragraphs: ["A estrutura varia de escola para escola, mas algumas áreas aparecem com frequência e beneficiam de uma base comum."],
        bullets: ["Alunos, matrículas e turmas.", "Professores, disciplinas e horários.", "Notas, pautas e assiduidade.", "Mensalidades, pagamentos e recibos.", "Funcionários, salários e despesas.", "Biblioteca, tarefas, conteúdos e comunicação."],
      },
      {
        heading: "Permissões fazem parte da organização",
        paragraphs: [
          "Centralizar dados não significa mostrar tudo a todos. Administração, secretaria, contabilidade, professores e alunos precisam de acessos diferentes.",
          "O Djondzo usa perfis para separar responsabilidades mantendo a informação na mesma plataforma.",
        ],
      },
    ],
  },
  "digital-school-library": {
    title: "Como funciona uma mediateca escolar digital",
    description: "Catálogo, exemplares, empréstimos e reservas organizados como parte do sistema da escola.",
    publishedAt: "2026-09-30", readingTime: "4 min", category: "Mediateca",
    keywords: ["mediateca escolar", "biblioteca escolar digital", "empréstimo de livros"],
    sections: [
      {
        heading: "Catálogo e exemplar não são a mesma coisa",
        paragraphs: ["O catálogo descreve a obra. Os exemplares representam as cópias físicas disponíveis na escola. Separar esses dois conceitos permite saber que um livro existe no acervo mesmo quando todos os seus exemplares estão emprestados."],
      },
      {
        heading: "O ciclo do empréstimo",
        paragraphs: ["Uma mediateca digital deve registar quem recebeu o exemplar, quando foi entregue, qual é o prazo e quando ocorreu a devolução. Regras de renovação e bloqueio por atraso podem ser aplicadas de forma consistente."],
        bullets: ["Pesquisar a obra.", "Verificar disponibilidade.", "Reservar quando permitido.", "Registar o empréstimo.", "Acompanhar prazo e devolução."],
      },
      {
        heading: "Ligação aos perfis da escola",
        paragraphs: ["Quando a biblioteca faz parte do sistema escolar, aluno e professor não precisam de uma segunda conta. O mesmo perfil pode ser usado para consultar o acervo e acompanhar reservas autorizadas."],
      },
    ],
  },
} as const;

const en = {
  "organize-school-fees": {
    title: "How to organize school fees without relying on separate spreadsheets",
    description: "A simple workflow that connects charges, receipts, student balances and financial reporting.",
    publishedAt: "2026-09-30", readingTime: "5 min", category: "Finance",
    keywords: ["school fees", "school fee management", "school payments"],
    sections: [
      {
        heading: "The problem starts when each team controls only one part",
        paragraphs: [
          "When the school office records payments in one sheet and finance keeps another record, the school becomes dependent on manual reconciliation. The same student can appear as paid in one place and pending in another.",
          "The solution is not simply to digitize the same spreadsheet. The workflow should connect the charge to the student, the payment to the charge, and the financial movement to reporting.",
        ],
      },
      {
        heading: "A workflow that can be audited",
        paragraphs: ["Each school fee charge should have an amount, period, status and payment history. When a partial payment is made, the remaining balance should stay visible until the charge is fully settled."],
        bullets: ["Create the charge for the student.", "Record the payment received.", "Update the outstanding balance.", "Issue the related receipt.", "Reflect the income in financial control."],
      },
      {
        heading: "What changes for the school",
        paragraphs: [
          "The school office no longer needs to inform finance through separate messages or sheets. Both teams see the same movement while working with the permissions of their own role.",
          "In Djondzo, financial management is designed to keep school fees, payments, receipts and reports connected to the student's record.",
        ],
      },
    ],
  },
  "track-school-attendance": {
    title: "How to track school attendance consistently",
    description: "What should be recorded to turn daily attendance into useful information for teachers and academic staff.",
    publishedAt: "2026-09-30", readingTime: "4 min", category: "Academic",
    keywords: ["school attendance", "absence tracking", "student attendance"],
    sections: [
      {
        heading: "Attendance needs context",
        paragraphs: [
          "An isolated attendance entry says very little. To be useful, it should identify at least the date, class, subject, teacher and status of each student.",
          "That context makes it possible to distinguish a real absence from a lesson where attendance has simply not been recorded yet.",
        ],
      },
      {
        heading: "Academic staff also need to monitor the record",
        paragraphs: ["Beyond student absences, the school needs to know which classes and subjects have not received the expected attendance record. This helps close gaps before reports are produced."],
        bullets: ["View attendance by student.", "Filter by class and subject.", "Identify days without records.", "Generate follow-up reports."],
      },
      {
        heading: "One source of information",
        paragraphs: ["When teachers, academic staff and students consult the same attendance base, the school has less need to move information between notebooks, files and manual reports."],
      },
    ],
  },
  "school-system-centralization": {
    title: "What a school management system should centralize",
    description: "A practical view of the areas that need to work together to avoid duplicated work.",
    publishedAt: "2026-09-30", readingTime: "6 min", category: "School management",
    keywords: ["school management system", "school software", "school digitalization"],
    sections: [
      {
        heading: "Having many modules is not enough",
        paragraphs: [
          "A school system becomes useful when its modules use the same information. The student registered by the school office should be the same student who appears in classes, academic reports, attendance and finance.",
          "When each module works like an island, the school continues to repeat data and correct discrepancies.",
        ],
      },
      {
        heading: "The areas that usually need to be connected",
        paragraphs: ["The structure varies from school to school, but some areas appear frequently and benefit from a shared information base."],
        bullets: ["Students, enrollment and classes.", "Teachers, subjects and timetables.", "Grades, reports and attendance.", "School fees, payments and receipts.", "Staff, payroll and expenses.", "Library, tasks, content and communication."],
      },
      {
        heading: "Permissions are part of the organization",
        paragraphs: [
          "Centralizing data does not mean showing everything to everyone. Administration, the school office, finance, teachers and students need different levels of access.",
          "Djondzo uses roles to separate responsibilities while keeping information in the same platform.",
        ],
      },
    ],
  },
  "digital-school-library": {
    title: "How a digital school library works",
    description: "Catalogue, copies, loans and reservations organized as part of the school's management system.",
    publishedAt: "2026-09-30", readingTime: "4 min", category: "Library",
    keywords: ["school library", "digital school library", "book loans"],
    sections: [
      {
        heading: "A catalogue record and a physical copy are not the same thing",
        paragraphs: ["The catalogue describes the work. Copies represent the physical books available at the school. Separating these concepts makes it possible to know that a title exists even when every copy is currently on loan."],
      },
      {
        heading: "The loan cycle",
        paragraphs: ["A digital library should record who received the copy, when it was checked out, the due date and when it was returned. Renewal rules and overdue restrictions can then be applied consistently."],
        bullets: ["Search for the title.", "Check availability.", "Reserve when allowed.", "Record the loan.", "Track the due date and return."],
      },
      {
        heading: "Connected to school profiles",
        paragraphs: ["When the library is part of the school system, students and teachers do not need a second account. The same profile can be used to search the collection and track authorized reservations."],
      },
    ],
  },
} as const;

const content = { pt, en } as const;

export function getPosts(locale: Locale): BlogPost[] {
  return (Object.keys(postSlugs) as PostId[]).map((id) => {
    const post = content[locale][id];
    return {
      id,
      slug: postSlugs[id][locale],
      title: post.title,
      description: post.description,
      publishedAt: post.publishedAt,
      readingTime: post.readingTime,
      category: post.category,
      keywords: [...post.keywords],
      sections: post.sections.map((section) => ({
        heading: section.heading,
        paragraphs: [...section.paragraphs],
        ...("bullets" in section && section.bullets ? { bullets: [...section.bullets] } : {}),
      })),
    };
  });
}

export function getPostBySlug(locale: Locale, slug: string) {
  return getPosts(locale).find((post) => post.slug === slug) ?? null;
}
