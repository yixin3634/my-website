"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">XX 机械设备</div>
          <nav className="hidden md:flex gap-8 text-sm text-gray-600">
            <a href="#product" className="hover:text-gray-900">产品介绍</a>
            <a href="#specs" className="hover:text-gray-900">技术参数</a>
            <a href="#features" className="hover:text-gray-900">产品特点</a>
            <a href="#contact" className="hover:text-gray-900">联系我们</a>
          </nav>
          <a href="#contact" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700">
            立即询价
          </a>
        </div>
      </header>

      {/* 顶部大图主视觉 */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-blue-400 font-medium mb-3">工业级 · 高可靠性</p>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              XX 型工业设备
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              专为高强度连续生产设计,稳定高效,广泛应用于各类制造场景。品质可靠,售后无忧。
            </p>
            <div className="flex gap-4">
              <a href="#contact" className="bg-blue-600 px-6 py-3 rounded-md font-medium hover:bg-blue-700">
                获取报价
              </a>
              <a href="#product" className="border border-gray-400 px-6 py-3 rounded-md font-medium hover:bg-white/10">
                了解详情
              </a>
            </div>
          </div>
          <div className="bg-gray-600 rounded-xl h-72 flex items-center justify-center text-gray-300">
            {/* 这里之后放产品图片 */}
            产品图片位置
          </div>
        </div>
      </section>

      {/* 产品介绍 */}
      <section id="product" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">产品介绍</h2>
        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
          XX 型工业设备采用先进制造工艺,结构坚固耐用,操作简便。适用于金属加工、
          自动化生产线等多种工业场景,能显著提升生产效率、降低运营成本。
          我们提供完善的安装调试与技术支持服务。
        </p>
      </section>

      {/* 技术参数 */}
      <section id="specs" className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">技术参数</h2>
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
            <table className="w-full text-left">
              <tbody>
                {[
                  ["型号", "XX-1000"],
                  ["额定功率", "15 kW"],
                  ["外形尺寸", "1200 × 800 × 1500 mm"],
                  ["设备重量", "850 kg"],
                  ["工作电压", "380V / 50Hz"],
                  ["生产效率", "500 件/小时"],
                ].map(([k, v], i) => (
                  <tr key={i} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4 font-medium text-gray-700 w-1/3">{k}</td>
                    <td className="px-6 py-4 text-gray-600">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 产品特点 */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-10">产品特点</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["高稳定性", "24小时连续运行,故障率低,保障生产不停机。"],
            ["节能高效", "优化能耗设计,相比同类产品节能 20% 以上。"],
            ["易于维护", "模块化结构,维护简便,备件供应充足。"],
          ].map(([title, desc], i) => (
            <div key={i} className="border border-gray-200 rounded-xl p-6">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xl mb-4">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 联系 / 询价 */}
      <section id="contact" className="bg-gray-900 text-white py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">获取报价与咨询</h2>
          <p className="text-gray-300 mb-10">
            填写您的需求,我们的工程师将在 24 小时内与您联系。
          </p>
          <div className="grid gap-4 text-left bg-white/5 p-8 rounded-xl">
            <input className="bg-white/10 border border-gray-600 rounded-md px-4 py-3 placeholder-gray-400" placeholder="您的姓名 / 公司" />
            <input className="bg-white/10 border border-gray-600 rounded-md px-4 py-3 placeholder-gray-400" placeholder="联系电话 / 邮箱" />
            <textarea className="bg-white/10 border border-gray-600 rounded-md px-4 py-3 placeholder-gray-400 h-28" placeholder="请描述您的需求(设备型号、数量等)" />
            <button className="bg-blue-600 py-3 rounded-md font-medium hover:bg-blue-700">
              提交询价
            </button>
          </div>
          <div className="mt-10 text-gray-300 space-y-1">
            <p>电话:400-XXX-XXXX</p>
            <p>邮箱:sales@example.com</p>
            <p>地址:XX省XX市XX工业园区</p>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-black text-gray-400 text-center py-8 text-sm">
        © 2026 XX 机械设备有限公司 版权所有
      </footer>
    </div>
  );
}