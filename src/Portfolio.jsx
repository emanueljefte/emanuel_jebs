import {
  CloudUploadOutlined,
  CodeOutlined,
  DatabaseOutlined,
  EnvironmentOutlined,
  GithubOutlined,
  LinkedinFilled,
  MailOutlined,
  SettingOutlined,
  ToolOutlined,
} from "@ant-design/icons";

const experiencia = [
  {
    id: 1,
    titulo: "Membro da Startup NGINAX COMPANY",
    data: "2022 - Presente",
    subtitulo: "Corporação de Tecnologia",
    legenda:
      "Contribuição contínua no desenvolvimento de soluções tecnológicas voltadas para transformação digital. Atuação em projetos de software, prototipagem e validação de ideias inovadoras no mercado angolano.",
  },
  {
    id: 2,
    titulo: "Feirante na ANGOTIC",
    data: "2025",
    subtitulo: "Corporação de Tecnologia",
    legenda:
      "Participação ativa como expositor na 5ª edição do maior fórum de tecnologia de Angola, representando soluções digitais voltadas para inovação e conectividade. Evento contou com mais de 150 startups e 20 mil visitantes.",
  },
  {
    id: 3,
    titulo: "Feira do Jovem Empreendedor – Academia BAI",
    data: "2021",
    subtitulo: "Corporação de Tecnologia",
    legenda:
      "Participação como jovem empreendedor na feira promovida pela Academia BAI, voltada para estimular o espírito de inovação entre estudantes e profissionais em formação.",
  },
];

const linguagens = [
  {
    id: 2,
    linguagem: "Python",
  },
  {
    id: 3,
    linguagem: "PHP",
  },
  {
    id: 4,
    linguagem: "Dart",
  },
  {
    id: 5,
    linguagem: "HTML",
  },
  {
    id: 6,
    linguagem: "CSS",
  },
  {
    id: 1,
    linguagem: "JavaScript",
  },
];

const bd = [
  {
    id: 1,
    data: "SQLite",
  },
  {
    id: 2,
    data: "MySQL",
  },
  {
    id: 3,
    data: "SQL Server",
  },
];

const backend = [
  {
    id: 1,
    framework: "Node.js",
  },
  {
    id: 2,
    framework: "React",
  },
  {
    id: 3,
    framework: "Flutter",
  },
  {
    id: 4,
    framework: "Tailwindcss",
  },
];

const ferramentas = [
  {
    id: 1,
    ferramenta: "VS Code",
  },
  {
    id: 2,
    ferramenta: "Git",
  },
  {
    id: 3,
    ferramenta: "GitHub",
  },
  {
    id: 4,
    ferramenta: "Postman",
  },
];

const deploy = [
  {
    id: 1,
    deploy: "Vercel",
  },
  {
    id: 2,
    deploy: "Netlify",
  },
];

function Portfolio() {
  return (
    <>
      <div className="bg-slate-800 text-gray-300 grid md:grid-cols-2 gap-5">
        <div className="col-span-1 flex items-center justify-center flex-col gap-2 m-2 md:mx-4 md:border-r-1">
          <div className="w-[150px]">
            <img
              src="/emanuel-2.jpg"
              className="rounded-full border-2"
              alt="Foto de Perfil do Emanuel Jefté"
            />
          </div>
          <h1 className="font-bold text-white/90 text-xl">Emanuel Jefté</h1>
          <div className="relative pb-3">
            <h2 className="text-gray-400 text-lg">Desenvolvedor Web</h2>
            <div className="absolute bottom-0 left-[50%] translate-x-[-50%] w-20 border-b-1 border-b-gray-500"></div>
          </div>
          <div className="text-center my-7 max-w-[450px]">
            <p>
              Desenvolvedor fullstack focado em criar soluções web e mobile com qualidade e dedicação.
            </p>
          </div>
          <div>
            <div className="flex gap-2">
              <MailOutlined />
              emanueldinganijoao13@gmail.com
            </div>
            <div className="flex gap-2">
              <EnvironmentOutlined />
              Cazenga, Luanda
            </div>
          </div>
          <div className="flex gap-x-4 my-7">
            <GithubOutlined className="text-4xl" />
            <LinkedinFilled className="text-4xl" />
          </div>
        </div>

        <div className="col-span-1 mb-2 mx-8 md:m-6">
          {/* Habilidades */}
          <div>
            <h2 className="text-xl font-bold my-2 pb-2 border-b-1">
              Habilidades Adquiridas
            </h2>
            <div className="flex flex-col md:flex-wrap gap-y-4">
              <div>
                <h3 className="flex gap-x-2 mb-1">
                  <CodeOutlined />
                  Linguagens
                </h3>
                <ul className="flex gap-2 flex-wrap ">
                  {linguagens.map((fer) => (
                    <li
                      key={fer.id}
                      className="border-1 border-white/30 rounded-full px-2 py-1 bg-slate-900 text-white/60"
                    >
                      {fer.linguagem}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="flex gap-x-2 mb-1">
                  <ToolOutlined />
                  Frameworks e Bibliotecas
                </h3>
                <ul className="flex gap-2 flex-wrap">
                  {backend.map((back) => (
                    <li
                      key={back.id}
                      className="border-1 border-white/30 rounded-full px-2 py-1 bg-slate-900 text-white/60"
                    >
                      {back.framework}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="flex gap-x-2 mb-1">
                  <DatabaseOutlined />
                  Bancos de Dados
                </h3>
                <ul className="flex gap-2 flex-wrap">
                  {bd.map((data) => (
                    <li
                      key={data.id}
                      className="border-1 border-white/30 rounded-full px-2 py-1 bg-slate-900 text-white/60"
                    >
                      {data.data}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col md:flex-row md:gap-x-18 gap-y-4">
                <div>
                  <h3 className="flex gap-x-2 mb-1">
                    <SettingOutlined />
                    Ferramentas de Desenvolvimento
                  </h3>
                  <ul className="flex gap-2 flex-wrap">
                    {ferramentas.map((fer) => (
                      <li
                        key={fer.id}
                        className="border-1 border-white/30 rounded-full px-2 py-1 bg-slate-900 text-white/60"
                      >
                        {fer.ferramenta}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex gap-x-2 mb-1">
                    <CloudUploadOutlined />
                    Plataformas de Deploy
                  </h3>
                  <ul className="flex gap-2 flex-wrap">
                    {deploy.map((d) => (
                      <li
                        key={d.id}
                        className="border-1 border-white/30 rounded-full px-2 py-1 bg-slate-900 text-white/60"
                      >
                        {d.deploy}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* EXPERIENCIA */}
          <div className="my-13">
            <h2 className="text-xl text-white/90 font-bold my-2 pb-2 border-b-1 border-b-white/30">
              Experiência
            </h2>
            {experiencia.map((exp) => (
              <div
                key={exp.id}
                className="relative border-l-2 border-l-white/30 pl-4 my-4"
              >
                <div className="w-[10px] absolute top-3 left-[-7px] rounded-full p-1.5 bg-gray-600"></div>
                <div className="flex justify-between gap-x-3">
                  <h3 className="text-white/90 font-semibold">{exp.titulo}</h3>
                  <div className="italic">{exp.data}</div>
                </div>
                {/* <div className="text-white/90 text-sm">{exp.subtitulo}</div> */}
                <p className="text-sm">{exp.legenda}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Portfolio;
