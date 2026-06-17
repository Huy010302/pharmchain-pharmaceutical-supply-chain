import { useState } from 'react';

interface Section {
  id: string;
  title: string;
  icon: string;
  content: React.ReactNode;
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="bg-black/40 border border-white/10 rounded-xl p-4 text-xs font-mono text-green-400 overflow-x-auto whitespace-pre-wrap leading-relaxed">
      {children}
    </pre>
  );
}

function InfoBox({ children, type = 'info' }: { children: React.ReactNode; type?: 'info' | 'warning' | 'success' | 'danger' }) {
  const styles = {
    info: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    warning: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    success: 'bg-green-500/10 border-green-500/30 text-green-400',
    danger: 'bg-red-500/10 border-red-500/30 text-red-400',
  };
  const icons = { info: 'ℹ️', warning: '⚠️', success: '✅', danger: '🚨' };
  return (
    <div className={`rounded-xl border p-3 ${styles[type]} my-3`}>
      <p className="text-sm leading-relaxed">{icons[type]} {children}</p>
    </div>
  );
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto my-3 rounded-xl border border-white/10">
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-white/5 border-b border-white/10">
            {headers.map(h => <th key={h} className="text-left px-3 py-2.5 text-white/60 font-semibold">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-white/5 hover:bg-white/3">
              {row.map((cell, j) => <td key={j} className="px-3 py-2 text-white/60">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DemoFlow({ title, steps }: { title: string; steps: { step: number; actor: string; action: string; detail: string; color?: string }[] }) {
  return (
    <div className="rounded-xl border border-white/10 overflow-hidden my-4">
      <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/10 p-4 border-b border-white/10">
        <h3 className="text-base font-bold text-white">{title}</h3>
      </div>
      <div className="p-4 space-y-2">
        {steps.map(s => (
          <div key={s.step} className={`flex items-start gap-3 p-3 rounded-xl border ${s.color || 'bg-white/5 border-white/5'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
              s.color?.includes('green') ? 'bg-green-500/20 border border-green-500/40 text-green-400' :
              s.color?.includes('red') ? 'bg-red-500/20 border border-red-500/40 text-red-400' :
              s.color?.includes('amber') ? 'bg-amber-500/20 border border-amber-500/40 text-amber-400' :
              'bg-blue-500/20 border border-blue-500/40 text-blue-400'
            }`}>
              {s.step}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded">{s.actor}</span>
                <span className="text-xs text-white/70">{s.action}</span>
              </div>
              <p className="text-xs text-white/40 mt-1">{s.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function UserGuideVI() {
  const [activeSection, setActiveSection] = useState('tongquan');
  const [searchTerm, setSearchTerm] = useState('');

  const sections: Section[] = [
    {
      id: 'tongquan',
      title: 'Tổng Quan Hệ Thống',
      icon: '🌐',
      content: (
        <div className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">PharmChain — Hệ Thống Quản Lý Chuỗi Cung Ứng Dược Phẩm</h2>
            <p className="text-sm text-white/60 leading-relaxed">
              PharmChain là hệ thống phi tập trung, được xây dựng trên nền tảng blockchain <strong className="text-white">Hyperledger Fabric 2.5+</strong>, 
              cung cấp khả năng truy xuất nguồn gốc thuốc từ đầu đến cuối, ngăn chặn thuốc giả xâm nhập, 
              đảm bảo tuân thủ quy định và cung cấp khả năng hiển thị theo thời gian thực cho toàn bộ chuỗi cung ứng.
            </p>
          </div>

          <InfoBox type="danger">
            Vấn đề toàn cầu: Thuốc giả và kém chất lượng chiếm ~10% nguồn cung thuốc tại các nước đang phát triển, 
            gây ra khoảng 100,000–250,000 ca tử vong mỗi năm. PharmChain giải quyết khủng hoảng này thông qua 
            truy xuất nguồn gốc bất biến trên blockchain.
          </InfoBox>

          <div>
            <h3 className="text-base font-bold text-white mb-3">Vấn Đề Được Giải Quyết</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { problem: 'Thuốc giả', solution: 'Xác minh serial + AI PharmaShield phát hiện' },
                { problem: 'Dữ liệu phân mảnh', solution: 'Sổ cái blockchain thống nhất cho mọi tổ chức' },
                { problem: 'Không tương tác được', solution: 'Tiêu chuẩn GS1 EPCIS 2.0 + API thống nhất' },
                { problem: 'Thu hồi chậm', solution: 'Smart contract tự động xác định trong < 60 giây' },
                { problem: 'Vi phạm chuỗi lạnh', solution: 'Giám sát IoT thời gian thực + cưỡng chế ngưỡng' },
                { problem: 'Không tuân thủ quy định', solution: 'Tích hợp sẵn DSCSA / EU FMD / GDP' },
              ].map(item => (
                <div key={item.problem} className="rounded-xl bg-white/5 border border-white/10 p-3">
                  <p className="text-xs font-bold text-red-400 mb-1">❌ {item.problem}</p>
                  <p className="text-xs text-green-400">✅ {item.solution}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-white mb-3">Công Nghệ Sử Dụng</h3>
            <Table
              headers={['Thành phần', 'Công nghệ', 'Phiên bản']}
              rows={[
                ['Blockchain', 'Hyperledger Fabric (Permissioned)', '2.5+'],
                ['Đồng thuận', 'Raft (Crash Fault Tolerant)', 'CFT'],
                ['Smart Contracts', 'Go / Node.js Chaincode', '—'],
                ['Frontend', 'React.js + TypeScript + TailwindCSS', '19 / 5 / 4'],
                ['Backend API', 'Node.js + Express + TypeScript', '20+'],
                ['AI Agent', 'Python + Isolation Forest (scikit-learn)', '3.10+'],
                ['Database (Off-chain)', 'PostgreSQL + MongoDB + Redis', '—'],
                ['World State (On-chain)', 'CouchDB', '—'],
                ['Lưu trữ File', 'IPFS', '—'],
                ['Danh tính', 'X.509 Certificates + Fabric CA', '—'],
                ['Tiêu chuẩn', 'GS1 EPCIS 2.0, DSCSA, EU FMD, GDP', '—'],
              ]}
            />
          </div>
        </div>
      )
    },
    {
      id: 'vaitro',
      title: 'Các Vai Trò',
      icon: '👥',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">6 Vai Trò Trong Hệ Thống</h2>
          <p className="text-sm text-white/60">Mỗi vai trò có quyền hạn riêng được kiểm soát bởi MSP và smart contract endorsement policy.</p>

          <div className="grid grid-cols-1 gap-3">
            {[
              {
                role: 'PharmaOrg', icon: '🏭', name: 'Nhà Sản Xuất Dược Phẩm', color: 'border-blue-500/30 bg-blue-500/5',
                can: ['Đăng ký sản phẩm thuốc và lô', 'Tạo đơn vị serial hóa (GS1 EPCIS 2.0)', 'Tạo vận đơn và khởi động chuyển sở hữu', 'Tải lên CoA và báo cáo phòng thí nghiệm', 'Xem giám sát chuỗi lạnh'],
                cannot: ['Khởi động thu hồi (chỉ RegulatorOrg)', 'Truy cập dữ liệu riêng tư của tổ chức khác'],
                modules: 'Dashboard, Đăng Ký Thuốc, Quản Lý Lô, Vận Đơn, Chuyển Sở Hữu, Chuỗi Lạnh'
              },
              {
                role: 'DistributorOrg', icon: '🚚', name: 'Nhà Phân Phối', color: 'border-cyan-500/30 bg-cyan-500/5',
                can: ['Xác nhận nhận hàng từ vận đơn', 'Giám sát chuỗi lạnh trong vận chuyển', 'Chuyển sở hữu cho tổ chức tiếp theo'],
                cannot: ['Đăng ký sản phẩm mới', 'Khởi động thu hồi', 'Cấp phát thuốc'],
                modules: 'Dashboard, Vận Đơn, Chuyển Sở Hữu, Chuỗi Lạnh'
              },
              {
                role: 'WholesaleOrg', icon: '🏪', name: 'Kho Bán Buôn', color: 'border-purple-500/30 bg-purple-500/5',
                can: ['Quản lý tồn kho', 'Giám sát chuỗi lạnh', 'Chuyển sở hữu cho nhà thuốc/bệnh viện'],
                cannot: ['Đăng ký sản phẩm', 'Khởi động thu hồi'],
                modules: 'Dashboard, Vận Đơn, Chuyển Sở Hữu, Chuỗi Lạnh'
              },
              {
                role: 'HospitalOrg', icon: '🏥', name: 'Bệnh Viện / Nhà Thuốc', color: 'border-green-500/30 bg-green-500/5',
                can: ['Xác minh tính xác thực thuốc trước khi cấp phát', 'Ghi nhận sự kiện cấp phát trên blockchain', 'Xem trạng thái thu hồi', 'Nhận thông báo thu hồi'],
                cannot: ['Chuyển sở hữu ngược lên thượng nguồn', 'Khởi động thu hồi'],
                modules: 'Dashboard, Xác Minh Thuốc, Thu Hồi (chỉ xem)'
              },
              {
                role: 'RegulatorOrg', icon: '⚖️', name: 'Cơ Quan Quản Lý (Cục Dược)', color: 'border-amber-500/30 bg-amber-500/5',
                can: ['TOÀN QUYỀN ĐỌC tất cả kênh', 'Khởi động và đóng thu hồi sản phẩm', 'Tạo báo cáo tuân thủ (DSCSA, FMD, GDP)', 'Truy cập toàn bộ lịch sử kiểm toán', 'Gắn cờ sản phẩm đáng ngờ'],
                cannot: ['Đăng ký sản phẩm (tách biệt nhiệm vụ)', 'Khởi động giao dịch thương mại'],
                modules: 'TẤT CẢ + Dashboard Kiểm Toán Quy Định'
              },
              {
                role: 'Patient', icon: '👤', name: 'Bệnh Nhân', color: 'border-pink-500/30 bg-pink-500/5',
                can: ['Quét QR kiểm tra xác thực thuốc', 'Xem kết quả đơn giản Xanh/Đỏ', 'Xem tóm tắt truy xuất cơ bản'],
                cannot: ['Truy cập dữ liệu nhạy cảm của tổ chức', 'Gửi giao dịch blockchain'],
                modules: 'Xác Minh Thuốc (giao diện đơn giản)'
              },
            ].map(role => (
              <div key={role.role} className={`rounded-xl border p-4 ${role.color}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{role.icon}</span>
                  <div>
                    <h3 className="text-base font-bold text-white">{role.role}</h3>
                    <p className="text-xs text-white/50">{role.name}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <p className="text-xs font-semibold text-green-400 mb-2">✅ CÓ THỂ LÀM</p>
                    <ul className="space-y-1">
                      {role.can.map(c => <li key={c} className="text-xs text-white/60">• {c}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-red-400 mb-2">🚫 KHÔNG THỂ</p>
                    <ul className="space-y-1">
                      {role.cannot.map(c => <li key={c} className="text-xs text-white/60">• {c}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="text-xs text-white/40">
                  <span className="font-semibold">Module:</span> {role.modules}
                </div>
              </div>
            ))}
          </div>

          <InfoBox type="info">
            Bạn có thể chuyển đổi vai trò trong demo bằng cách nhấn vào nút vai trò ở góc trên bên phải và chọn vai trò khác.
          </InfoBox>
        </div>
      )
    },
    {
      id: 'demoxacminh',
      title: 'Demo: Xác Minh Thuốc',
      icon: '🔍',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">Demo Flow: Xác Minh Thuốc Tại Nhà Thuốc</h2>
          <p className="text-sm text-white/60">Kịch bản: Dược sĩ tại Bệnh viện Bạch Mai xác minh thuốc trước khi cấp phát cho bệnh nhân.</p>

          <DemoFlow 
            title="Quy Trình Xác Minh Thuốc"
            steps={[
              { step: 1, actor: 'Người dùng', action: 'Chọn vai trò HospitalOrg', detail: 'Nhấn vào dropdown vai trò ở góc trên phải → Chọn "HospitalOrg" (🏥 Dr. James Park)' },
              { step: 2, actor: 'Người dùng', action: 'Vào module Drug Verification', detail: 'Nhấn "Drug Verification" ở sidebar trái' },
              { step: 3, actor: 'Người dùng', action: 'Nhập số serial hoặc quét QR', detail: 'Nhập vào ô tìm kiếm hoặc sử dụng các nút Quick demo' },
              { step: 4, actor: 'Hệ thống', action: 'Kiểm tra trên blockchain', detail: 'Smart contract kiểm tra: Serial tồn tại? Thu hồi? Hết hạn? Chuỗi lạnh? Sở hữu hợp lệ?' },
              { step: 5, actor: 'PharmaShield AI', action: 'Tính điểm rủi ro', detail: 'Kết hợp rule-based + ML Isolation Forest → Score 0-100' },
              { step: 6, actor: 'Hệ thống', action: 'Hiển thị kết quả', detail: 'XANH = An toàn cấp phát | ĐỎ = CHẶN cấp phát', color: 'bg-green-500/5 border-green-500/20' },
            ]}
          />

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-green-500/10 border border-green-500/30 p-4 text-center">
              <div className="text-3xl mb-2">✅</div>
              <p className="text-sm font-bold text-green-400">THUỐC HỢP LỆ</p>
              <p className="text-xs text-white/50 mt-1">Serial: SN-PCT500-000001</p>
              <p className="text-xs text-white/30 mt-1">Risk Score: 8/100 (Low)</p>
              <p className="text-xs text-green-400/70 mt-2">Cho phép cấp phát</p>
            </div>
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-center">
              <div className="text-3xl mb-2">🚨</div>
              <p className="text-sm font-bold text-red-400">THUỐC BỊ THU HỒI</p>
              <p className="text-xs text-white/50 mt-1">Serial: SN-MET850-000001</p>
              <p className="text-xs text-white/30 mt-1">Risk Score: 95/100 (Critical)</p>
              <p className="text-xs text-red-400/70 mt-2">🚫 CHẶN cấp phát</p>
            </div>
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 p-4 text-center">
              <div className="text-3xl mb-2">❓</div>
              <p className="text-sm font-bold text-rose-400">THUỐC GIẢ / KHÔNG XÁC ĐỊNH</p>
              <p className="text-xs text-white/50 mt-1">Serial: SN-UNKNOWN-999</p>
              <p className="text-xs text-white/30 mt-1">Risk Score: 88/100 (Critical)</p>
              <p className="text-xs text-red-400/70 mt-2">🚫 CHẶN + Điều tra ngay</p>
            </div>
          </div>

          <InfoBox type="warning">
            Thử ngay: Vào module Drug Verification, sử dụng các nút "Quick demo" để thử các kịch bản khác nhau: Valid Drug, Recalled Drug, Unknown/Counterfeit, Cold Chain Issue.
          </InfoBox>

          <div>
            <h3 className="text-base font-bold text-white mb-3">Xem Chuỗi Truy Xuất</h3>
            <p className="text-sm text-white/60 mb-3">Sau khi xác minh, nhấn "View Traceability" để xem toàn bộ hành trình của sản phẩm:</p>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <div className="flex items-center justify-between">
                {[
                  { org: 'PharmaOrg', icon: '🏭', action: 'Sản xuất' },
                  { org: 'DistributorOrg', icon: '🚚', action: 'Phân phối' },
                  { org: 'WholesaleOrg', icon: '🏪', action: 'Bán buôn' },
                  { org: 'HospitalOrg', icon: '🏥', action: 'Nhà thuốc' },
                ].map((step, i) => (
                  <div key={step.org} className="flex items-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xl mb-1">
                        {step.icon}
                      </div>
                      <p className="text-xs font-bold text-white">{step.org}</p>
                      <p className="text-xs text-white/40">{step.action}</p>
                    </div>
                    {i < 3 && <div className="w-8 h-px bg-gradient-to-r from-blue-500/50 to-cyan-500/50 mx-2" />}
                  </div>
                ))}
              </div>
              <p className="text-xs text-white/30 text-center mt-3">Mỗi bước có timestamp và TX hash trên blockchain</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'demothuhoi',
      title: 'Demo: Thu Hồi Sản Phẩm',
      icon: '🚨',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">Demo Flow: Thu Hồi Sản Phẩm Khẩn Cấp</h2>
          <p className="text-sm text-white/60">Kịch bản: Cục Dược phát hiện lô Metformin nhiễm NDMA và khởi động thu hồi.</p>

          <InfoBox type="danger">
            Chỉ RegulatorOrg mới có quyền khởi động thu hồi sản phẩm. Đây là quy định bắt buộc được cưỡng chế bởi smart contract endorsement policy.
          </InfoBox>

          <DemoFlow 
            title="Quy Trình Thu Hồi Sản Phẩm"
            steps={[
              { step: 1, actor: 'Người dùng', action: 'Chọn vai trò RegulatorOrg', detail: 'Nhấn dropdown vai trò → Chọn "RegulatorOrg" (⚖️ Inspecto. Anna Vo)' },
              { step: 2, actor: 'Người dùng', action: 'Vào module Recall Management', detail: 'Nhấn "Recall Management" ở sidebar' },
              { step: 3, actor: 'Người dùng', action: 'Xem thu hồi đang hoạt động', detail: 'RECALL-2025-001 (Metformin HCl 850mg) — Class I — Contamination', color: 'bg-red-500/5 border-red-500/20' },
              { step: 4, actor: 'Người dùng', action: 'Nhấn "Initiate Recall" (mô phỏng)', detail: 'Nhập Batch ID, Severity Level (Class I/II/III), Reason' },
              { step: 5, actor: 'Smart Contract', action: 'IdentifyAffectedUnits()', detail: 'Quét toàn bộ sổ cái → Tìm tất cả serial thuộc lô bị thu hồi', color: 'bg-amber-500/5 border-amber-500/20' },
              { step: 6, actor: 'Smart Contract', action: 'Gửi thông báo < 60 giây', detail: 'Dashboard alert + Email + SMS đến: DistributorOrg, WholesaleOrg, HospitalOrg', color: 'bg-amber-500/5 border-amber-500/20' },
              { step: 7, actor: 'Tất cả HospitalOrg', action: 'Cấp phát bị CHẶN tự động', detail: 'DispenseDrug() không thể thực hiện cho các serial bị thu hồi', color: 'bg-red-500/5 border-red-500/20' },
              { step: 8, actor: 'RegulatorOrg', action: 'Theo dõi Recovery Progress', detail: 'Xem tỷ lệ thu hồi: 14,320 / 20,000 (71.6%)', color: 'bg-green-500/5 border-green-500/20' },
            ]}
          />

          <div>
            <h3 className="text-base font-bold text-white mb-3">Mức Độ Nghiêm Trọng Thu Hồi</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3">
                <p className="text-sm font-bold text-red-400">Class I</p>
                <p className="text-xs text-white/50 mt-1">Nguy hiểm nghiêm trọng đến sức khỏe hoặc tử vong</p>
              </div>
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3">
                <p className="text-sm font-bold text-amber-400">Class II</p>
                <p className="text-xs text-white/50 mt-1">Có thể gây tác dụng phụ tạm thời hoặc có thể đảo ngược</p>
              </div>
              <div className="rounded-xl bg-blue-500/10 border border-blue-500/30 p-3">
                <p className="text-sm font-bold text-blue-400">Class III</p>
                <p className="text-xs text-white/50 mt-1">Ít có khả năng gây hại cho sức khỏe</p>
              </div>
            </div>
          </div>

          <InfoBox type="success">
            Kiểm chứng: Sau khi thu hồi được khởi động, chuyển sang vai trò HospitalOrg, vào Drug Verification, và thử xác minh serial thuộc lô bị thu hồi → Kết quả sẽ là "RECALLED" và cấp phát bị CHẶN.
          </InfoBox>
        </div>
      )
    },
    {
      id: 'demochuoilanh',
      title: 'Demo: Chuỗi Lạnh',
      icon: '❄️',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">Demo Flow: Giám Sát Chuỗi Lạnh</h2>
          <p className="text-sm text-white/60">Kịch bản: Phát hiện vi phạm nhiệt độ trong vận chuyển Insulin Glargine.</p>

          <DemoFlow 
            title="Quy Trình Giám Sát Chuỗi Lạnh"
            steps={[
              { step: 1, actor: 'Người dùng', action: 'Chọn vai trò DistributorOrg hoặc WholesaleOrg', detail: 'Các vai trò này có quyền xem giám sát chuỗi lạnh' },
              { step: 2, actor: 'Người dùng', action: 'Vào module Cold Chain Monitor', detail: 'Nhấn "Cold Chain Monitor" ở sidebar' },
              { step: 3, actor: 'Hệ thống', action: 'Hiển thị cảnh báo vi phạm', detail: 'SHIP-2025-002 (Insulin Glargine) — Temperature: 9.2°C (max: 8°C)', color: 'bg-red-500/5 border-red-500/20' },
              { step: 4, actor: 'IoT Sensor', action: 'Gửi dữ liệu đến IoT Gateway', detail: 'Nhiệt độ, độ ẩm, GPS mỗi 5 phút' },
              { step: 5, actor: 'Smart Contract', action: 'CheckThresholdViolation()', detail: 'So sánh với tempMin=2°C, tempMax=8°C', color: 'bg-amber-500/5 border-amber-500/20' },
              { step: 6, actor: 'Smart Contract', action: 'MarkAsNonCompliant()', detail: 'Ghi event vi phạm lên blockchain với dataHash', color: 'bg-red-500/5 border-red-500/20' },
              { step: 7, actor: 'Hệ thống', action: 'Gửi alert tức thì', detail: 'Thông báo đến DistributorOrg (carrier) và RegulatorOrg' },
            ]}
          />

          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <h3 className="text-sm font-bold text-white mb-3">Biểu Đồ Nhiệt Độ</h3>
            <div className="h-32 flex items-end justify-between gap-1 mb-2">
              {[4.2, 4.8, 5.1, 6.3, 7.2, 8.5, 9.2, 8.1, 7.4, 6.8, 5.9].map((temp, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div 
                    className={`w-full rounded-t ${temp > 8 ? 'bg-red-500' : temp > 6 ? 'bg-amber-500' : 'bg-blue-500'}`}
                    style={{ height: `${temp * 10}px` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-white/40">
              <span>08:00</span>
              <span className="text-red-400">← Vi phạm tại 14:00 (9.2°C)</span>
              <span>18:00</span>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs">
              <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded" /><span className="text-white/40">Vượt ngưỡng ({">"} 8°C)</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 bg-amber-500 rounded" /><span className="text-white/40">Cảnh báo ({">"} 6°C)</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded" /><span className="text-white/40">Bình thường</span></div>
            </div>
          </div>

          <InfoBox type="warning">
            Tác động: Khi HospitalOrg xác minh serial thuộc lô hàng này, Risk Score sẽ tăng +30 điểm do vi phạm chuỗi lạnh. Hệ thống sẽ yêu cầu xác minh thêm trước khi cho phép cấp phát.
          </InfoBox>
        </div>
      )
    },
    {
      id: 'pharmashield',
      title: 'PharmaShield AI',
      icon: '🛡️',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">PharmaShield AI Agent — Phát Hiện Thuốc Giả</h2>
          <p className="text-sm text-white/60">Hệ thống AI lai kết hợp phát hiện dựa trên quy tắc (rule-based) và học máy (Isolation Forest) để đánh giá rủi ro thuốc giả theo thời gian thực.</p>

          <div>
            <h3 className="text-base font-bold text-white mb-3">Thang Điểm Rủi Ro</h3>
            <div className="grid grid-cols-4 gap-3">
              {[
                { range: '0-30', level: 'Low', color: 'bg-green-500/20 border-green-500/30 text-green-400', action: 'Cho phép hoạt động bình thường', icon: '🟢' },
                { range: '31-60', level: 'Medium', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400', action: 'Giám sát + yêu cầu xác minh thêm', icon: '🟡' },
                { range: '61-80', level: 'High', color: 'bg-orange-500/20 border-orange-500/30 text-orange-400', action: 'Gắn cờ + thông báo stakeholder', icon: '🟠' },
                { range: '81-100', level: 'Critical', color: 'bg-red-500/20 border-red-500/30 text-red-400', action: 'CHẶN cấp phát + alert RegulatorOrg', icon: '🔴' },
              ].map(item => (
                <div key={item.level} className={`rounded-xl border p-3 text-center ${item.color}`}>
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-xs font-mono font-bold mb-1">{item.range}</p>
                  <p className="font-bold text-sm mb-2">{item.level}</p>
                  <p className="text-xs opacity-70 leading-tight">{item.action}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-white mb-3">Quy Tắc Phát Hiện</h3>
            <div className="space-y-2">
              {[
                { rule: 'Serial không tồn tại trên blockchain', points: '+40', reason: 'Có thể là hàng giả' },
                { rule: 'Sản phẩm bị thu hồi', points: '+50', reason: 'KHÔNG được cấp phát' },
                { rule: 'Quét trùng lặp tại vị trí không thể', points: '+35', reason: 'Serial có thể bị sao chép' },
                { rule: 'Vi phạm chuỗi lạnh', points: '+30', reason: 'Sản phẩm có thể bị hư hỏng' },
                { rule: 'Chủ sở hữu không hợp lệ', points: '+40', reason: 'Nguồn gốc đáng ngờ' },
                { rule: 'Sản phẩm đã hết hạn/đã cấp phát', points: '+45', reason: 'Không thể cấp phát lại' },
              ].map(item => (
                <div key={item.rule} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-red-400 font-bold text-sm w-12 text-center">{item.points}</span>
                  <div className="flex-1">
                    <p className="text-xs text-white">{item.rule}</p>
                    <p className="text-xs text-white/40">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-bold text-white mb-3">ML: Isolation Forest</h3>
            <div className="rounded-xl bg-purple-500/10 border border-purple-500/20 p-4">
              <ul className="space-y-2 text-sm text-white/60">
                <li>• <strong className="text-white">Thuật toán</strong>: Isolation Forest (unsupervised anomaly detection)</li>
                <li>• <strong className="text-white">Input</strong>: Scan location, timestamp patterns, route deviation, verification frequency</li>
                <li>• <strong className="text-white">Training data</strong>: Lịch sử giao dịch blockchain, IoT events, verification scans</li>
                <li>• <strong className="text-white">Output</strong>: Anomaly score đóng góp vào final risk score</li>
              </ul>
            </div>
          </div>

          <Table
            headers={['Chỉ số', 'Giá trị']}
            rows={[
              ['Tỷ lệ True Positive', '97.3%'],
              ['Tỷ lệ False Positive', '1.2%'],
              ['Độ trễ đánh giá', '< 2 giây'],
            ]}
          />
        </div>
      )
    },
    {
      id: 'smartcontract',
      title: 'Smart Contracts',
      icon: '📜',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">5 Smart Contract Chính</h2>
          <p className="text-sm text-white/60">Các chaincode được triển khai trên Hyperledger Fabric với endorsement policy cụ thể cho từng loại giao dịch.</p>

          {[
            {
              name: 'DrugRegistryContract',
              endorsement: 'PharmaOrg + RegulatorOrg',
              functions: ['RegisterDrugProduct()', 'RegisterDrugBatch()', 'RegisterSerializedUnit()', 'GetDrugProduct()', 'GetDrugBatch()'],
              desc: 'Đăng ký sản phẩm thuốc, lô, và serial hóa đơn vị theo tiêu chuẩn GS1 EPCIS 2.0'
            },
            {
              name: 'OwnershipTransferContract',
              endorsement: 'Tổ chức Gửi + Tổ chức Nhận',
              functions: ['CreateShipment()', 'TransferOwnership()', 'ConfirmReceipt()', 'GetOwnershipHistory()'],
              desc: 'Quản lý chuyển giao quyền sở hữu. Yêu cầu chữ ký từ cả hai bên.'
            },
            {
              name: 'ColdChainComplianceContract',
              endorsement: 'DistributorOrg hoặc IoT Gateway',
              functions: ['LogColdChainEvent()', 'CheckThresholdViolation()', 'MarkAsNonCompliant()', 'GetColdChainHistory()'],
              desc: 'Xử lý dữ liệu cảm biến IoT. Tự động đánh dấu NonCompliant khi vượt ngưỡng.'
            },
            {
              name: 'VerificationAndDispensingContract',
              endorsement: 'HospitalOrg',
              functions: ['VerifyDrug()', 'DispenseDrug()', 'GetVerificationLog()', 'QueryDrugStatus()'],
              desc: 'Xác minh trước khi cấp phát và ghi nhận sự kiện cấp phát tại nhà thuốc/bệnh viện.'
            },
            {
              name: 'RecallManagementContract',
              endorsement: 'Chỉ RegulatorOrg',
              functions: ['TriggerRecall()', 'IdentifyAffectedUnits()', 'UpdateRecallStatus()', 'CloseRecallCase()'],
              desc: 'Chỉ RegulatorOrg có quyền khởi động thu hồi. Tự động xác định và thông báo đơn vị bị ảnh hưởng.'
            },
          ].map(contract => (
            <div key={contract.name} className="rounded-xl border border-white/10 bg-white/3 overflow-hidden">
              <div className="flex items-center justify-between p-3 border-b border-white/10 bg-white/5">
                <div>
                  <p className="font-bold text-white">{contract.name}</p>
                  <p className="text-xs text-white/40">{contract.desc}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-amber-400">Endorsement: {contract.endorsement}</span>
                </div>
              </div>
              <div className="p-3">
                <div className="flex flex-wrap gap-1">
                  {contract.functions.map(fn => (
                    <span key={fn} className="font-mono text-xs text-green-400 bg-black/30 rounded px-2 py-1">{fn}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div>
            <h3 className="text-base font-bold text-white mb-3">Quy Tắc Xác Thực</h3>
            <CodeBlock>{`IF lô thuốc không tồn tại trên sổ cái:
    TỪ CHỐI mọi yêu cầu transfer, verify, dispense

IF người gửi không phải chủ sở hữu đăng ký:
    TỪ CHỐI chuyển sở hữu

IF tổ chức nhận không phải thành viên consortium:
    TỪ CHỐI chuyển sở hữu

IF nhiệt độ hoặc độ ẩm vượt ngưỡng:
    ĐÁNH DẤU lô hàng là Non-Compliant
    GỬI alert đến logistics provider và regulator

IF trạng thái sản phẩm là RECALLED, EXPIRED, NON_COMPLIANT:
    CHẶN giao dịch cấp phát
    THÔNG BÁO stakeholder và regulator

IF cùng serial xuất hiện tại 2 vị trí không thể trong thời gian ngắn:
    GẮN CỜ serial bị sao chép (rủi ro thuốc giả)
    ALERT RegulatorOrg ngay lập tức

IF serial không tồn tại trong sổ cái:
    PHÂN LOẠI là sản phẩm UNKNOWN
    CHẶN cấp phát
    GẮN CỜ để điều tra`}</CodeBlock>
          </div>
        </div>
      )
    },
    {
      id: 'cauhoi',
      title: 'Câu Hỏi Thường Gặp',
      icon: '❓',
      content: (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white mb-2">Câu Hỏi Thường Gặp (FAQ)</h2>

          {[
            {
              q: 'Tại sao dùng Hyperledger Fabric thay vì Ethereum?',
              a: 'Chuỗi cung ứng dược phẩm yêu cầu: (1) Danh tính xác thực bằng X.509 certificates - Ethereum là ẩn danh; (2) Throughput cao 2,000-3,500 TPS - Ethereum chỉ ~15 TPS; (3) Không phí gas - Ethereum tốn phí cao; (4) Kiểm soát truy cập theo vai trò - cần thiết cho tuân thủ quy định; (5) Private Data Collections - bảo vệ dữ liệu nhạy cảm.'
            },
            {
              q: 'Làm sao phát hiện thuốc giả?',
              a: 'PharmChain sử dụng nhiều lớp bảo vệ: (1) Serial validation - serial không tồn tại = gắn cờ ngay; (2) Geographic impossibility - cùng serial ở 2 nơi trong thời gian không thể; (3) AI Isolation Forest - phát hiện pattern bất thường; (4) Duplicate scan detection - quét 2 lần liên tiếp; (5) Ownership chain validation - người gửi phải là chủ sở hữu.'
            },
            {
              q: 'Thông báo thu hồi đến stakeholder nhanh như thế nào?',
              a: 'Smart contract RecallManagementContract tự động xác định TẤT CẢ serial bị ảnh hưởng trong vài giây, sau đó gửi thông báo đến mọi tổ chức đang giữ hàng. Tổng thời gian: < 60 giây (dashboard alert + email + SMS đồng thời).'
            },
            {
              q: 'Dữ liệu giá cả/hợp đồng có bị lộ không?',
              a: 'Không. Hyperledger Fabric Private Data Collections đảm bảo dữ liệu nhạy cảm chỉ nằm giữa 2 tổ chức liên quan. Hash của dữ liệu được ghi on-chain để xác minh tính toàn vẹn, nhưng các tổ chức khác không thể truy cập nội dung.'
            },
            {
              q: 'Bệnh nhân quét QR thấy gì?',
              a: 'Giao diện đơn giản: 🟢 XANH = Thuốc xác thực, an toàn sử dụng; 🔴 ĐỎ = Thu hồi/đáng ngờ/không xác định - KHÔNG sử dụng. Có tóm tắt truy xuất cơ bản (Nhà sản xuất → Nhà thuốc) nhưng không hiển thị dữ liệu nhạy cảm.'
            },
            {
              q: 'Khi vi phạm chuỗi lạnh xảy ra thì sao?',
              a: 'Smart contract tự động: (1) Đánh dấu lô hàng là "NonCompliant"; (2) Ghi event vi phạm lên blockchain với hash dữ liệu cảm biến; (3) Gửi cảnh báo đến nhà vận chuyển và RegulatorOrg; (4) Tăng risk score +30 điểm khi xác minh.'
            },
            {
              q: 'Làm sao đảm bảo dữ liệu IoT đáng tin cậy?',
              a: 'Oracle problem được giải quyết bằng: (1) Certified IoT gateways với xác thực thiết bị + chữ ký số; (2) Timestamp validation trước khi ghi; (3) Anomaly detection trên dữ liệu cảm biến; (4) Data hash verification.'
            },
          ].map((item, i) => (
            <div key={i} className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
              <div className="p-4 pb-2">
                <p className="text-sm font-bold text-white">❓ {item.q}</p>
              </div>
              <div className="px-4 pb-4">
                <p className="text-sm text-white/60 leading-relaxed">💡 {item.a}</p>
              </div>
            </div>
          ))}
        </div>
      )
    },
  ];

  const filteredSections = sections.filter(s =>
    searchTerm === '' ||
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeSection_ = sections.find(s => s.id === activeSection);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left sidebar */}
      <div className="w-56 flex-shrink-0 border-r border-white/10 overflow-y-auto bg-black/20">
        <div className="p-3">
          <div className="mb-3">
            <h2 className="text-sm font-bold text-white mb-1">📖 Hướng Dẫn Sử Dụng</h2>
            <p className="text-xs text-white/40">PharmChain v2.5 — Tiếng Việt</p>
          </div>
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-white/20 focus:outline-none mb-3"
          />
          <nav className="space-y-0.5">
            {filteredSections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left transition-all ${
                  activeSection === section.id
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-base">{section.icon}</span>
                <span className="text-xs font-medium">{section.title}</span>
              </button>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-white/10">
            <a 
              href="/HUONG_DAN_SU_DUNG_PHARMCHAIN.md"
              target="_blank"
              className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all"
            >
              <span>📄</span>
              <span className="text-xs">Tải PDF / Markdown</span>
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl p-6">
          {activeSection_ ? (
            <div>
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                <span className="text-3xl">{activeSection_.icon}</span>
                <div>
                  <h1 className="text-xl font-bold text-white">{activeSection_.title}</h1>
                  <p className="text-xs text-white/40">Hướng dẫn PharmChain · Mục {sections.indexOf(activeSection_) + 1} / {sections.length}</p>
                </div>
              </div>
              {activeSection_.content}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-white/40">Chọn một mục từ sidebar bên trái</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
