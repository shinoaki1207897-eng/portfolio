export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* ナビゲーション */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur border-b border-gray-100 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-lg">あきら</span>
          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#about" className="hover:text-gray-900">About</a>
            <a href="#skills" className="hover:text-gray-900">Skills</a>
            <a href="#projects" className="hover:text-gray-900">Projects</a>
            <a href="#contact" className="hover:text-gray-900">Contact</a>
          </div>
        </div>
      </nav>

      {/* ヒーロー */}
      <section className="pt-40 pb-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold mb-4 tracking-tight">あきら</h1>
          <p className="text-xl text-gray-500 mb-2">機械工学専攻 / 大学3年生</p>
          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
            機械工学をベースに、Pythonによるデータ分析を学んでいます。<br />
            エンジニアリングと数理的思考を活かしたインターンを探しています。
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <a
              href="#projects"
              className="bg-gray-900 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-700 transition"
            >
              プロジェクトを見る
            </a>
            <a
              href="#contact"
              className="border border-gray-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition"
            >
              連絡する
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-10">About</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p className="text-gray-600 leading-relaxed">
                機械工学を専攻する大学3年生です。力学や熱力学などの工学的知識を持ちながら、
                データ分析やプログラミングにも興味を持ち、Pythonを独学で学習中です。
                工学的な課題をデータや数値で解決することに面白さを感じています。
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="text-gray-400 w-20 shrink-0">専攻</span>
                <span>機械工学</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-20 shrink-0">学年</span>
                <span>大学3年生</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-20 shrink-0">興味</span>
                <span>データ分析・数値シミュレーション</span>
              </div>
              <div className="flex gap-3">
                <span className="text-gray-400 w-20 shrink-0">GitHub</span>
                <a
                  href="https://github.com/shinoaki1207897-eng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  shinoaki1207897-eng
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-10">Skills</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div key={skill.name} className="border border-gray-100 rounded-xl p-5 hover:shadow-sm transition">
                <div className="text-2xl mb-2">{skill.icon}</div>
                <div className="font-medium mb-1">{skill.name}</div>
                <div className="text-sm text-gray-500">{skill.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-10">Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg">{project.title}</h3>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{project.lang}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1"
                >
                  GitHub で見る →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <p className="text-gray-600 mb-8">
            インターンや共同作業のご連絡はこちらからお気軽にどうぞ。
          </p>
          <a
            href="mailto:shinoaki1207897@gmail.com"
            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-700 transition"
          >
            メールを送る
          </a>
          <div className="mt-6">
            <a
              href="https://github.com/shinoaki1207897-eng"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-900 text-sm"
            >
              GitHub: shinoaki1207897-eng
            </a>
          </div>
        </div>
      </section>

      <footer className="py-6 text-center text-xs text-gray-400 border-t border-gray-100">
        © 2026 あきら
      </footer>
    </div>
  );
}

const skills = [
  { name: "Python", icon: "🐍", desc: "データ分析・スクリプト作成" },
  { name: "pandas", icon: "📊", desc: "データの読み込み・加工・集計" },
  { name: "matplotlib", icon: "📈", desc: "グラフ描画・データ可視化" },
  { name: "機械工学", icon: "⚙️", desc: "力学・熱力学・材料力学" },
  { name: "CSV処理", icon: "📁", desc: "ファイル操作・データ整形" },
  { name: "Git / GitHub", icon: "🐙", desc: "バージョン管理・コード公開" },
];

const projects = [
  {
    title: "Python データ分析ポートフォリオ",
    lang: "Python",
    desc: "Pythonの基礎文法からCSV操作、pandas・matplotlibを使ったデータ分析・可視化までを実装した学習用リポジトリ。",
    tags: ["Python", "pandas", "matplotlib", "データ分析"],
    url: "https://github.com/shinoaki1207897-eng/python-portfolio",
  },
];
