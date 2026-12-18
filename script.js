// =========================================================
// script.js – phần "điều khiển" của album
// Muốn thêm/sửa ảnh: chỉ cần sửa mảng ALBUM ngay bên dưới
// =========================================================
{
  // ===== 1. DỮ LIỆU ALBUM =====
  // Mỗi chương: { nhan (chữ trên thanh chọn), lon (chữ to), tieuDe, khoang, moTa, bia, anh: [...] }
  //   - bia: tên ảnh làm nền băng tiêu đề chương
  //   - viTriBia: dời ảnh bìa để thấy rõ mặt, ví dụ "50% 22%" (số thứ hai nhỏ = thấy phần trên ảnh nhiều hơn)
  //   - chuDuoi: true = dời chữ tiêu đề xuống phía dưới băng (để không che mặt người trong ảnh bìa)
  //   - biaToanAnh: true = hiện trọn ảnh bìa (không cắt), chữ dời xuống dưới để thấy rõ mặt mọi người
  //   - Muốn chia chương thành nhiều khu, thay "anh" bằng "nhom": [{ ten, tieuDe, loi, khung, anh: [...] }]
  //     (khung: true = khu nền đỏ viền vàng riêng biệt)
  // Mỗi ảnh: { src, w, h, chuThich, ngay }
  //   - w, h: kích thước ảnh (để giữ đúng tỉ lệ, không bị cắt)
  //   - ngay: ngày chụp theo dạng "năm-tháng-ngày"; để "" nếu không biết
  //   - Mỗi ảnh cần thêm bản nhỏ cùng tên trong thư mục anh/nho
  // Ảnh xếp từ cũ đến mới. Ảnh không có ngày chụp gốc được xếp theo ước đoán.
  const ALBUM = [
    { nhan: "Thuở ấy", lon: "Thuở ấy", tieuDe: "Ngày đầu chung đôi", khoang: "Những năm 2000", bia: "01-thuo-hen-ho", viTriBia: "50% 30%", chuDuoi: true,
      moTa: "Từ những buổi hẹn hò áo hồng, khăn len đến ngày về chung một nhà, rồi đón đứa con đầu lòng: nơi mọi câu chuyện bắt đầu.",
      anh: [
        { src: "anh/01-thuo-hen-ho.jpg", w: 1200, h: 1600, chuThich: "Thuở mới yêu nhau", ngay: "" },
        { src: "anh/02-ngay-cuoi.jpg", w: 478, h: 640, chuThich: "Ngày cưới", ngay: "" },
        { src: "anh/31-con-dau-long.jpg", w: 1125, h: 1500, chuThich: "Đón con đầu lòng", ngay: "" }
      ] },
    { nhan: "2010s", lon: "2010s", tieuDe: "Những năm con còn nhỏ", khoang: "Khoảng 2011 – 2016", bia: "07-ben-ninh-kieu",
      moTa: "",
      nhom: [
        { ten: "Bố & Mẹ", tieuDe: "Những tháng năm tần tảo", khung: true,
          loi: "Những ngày vượt nắng thắng mưa của bố\nNhững đêm chờ cơm của mẹ.",
          anh: [
            { src: "anh/03-ca-lam-dem.jpg", w: 540, h: 960, chuThich: "Những ca làm đêm", ngay: "" },
            { src: "anh/21-sinh-nhat-co-quan.jpg", w: 1200, h: 1600, chuThich: "Sinh nhật ở cơ quan", ngay: "" },
            { src: "anh/04-cap-treo.jpg", w: 720, h: 960, chuThich: "Bố mẹ đi cáp treo", ngay: "" },
            { src: "anh/28-cham-chi.jpg", w: 1067, h: 1600, chuThich: "Những đêm miệt mài", ngay: "" }
          ] },
        { ten: "Hai anh em", tieuDe: "Lớn lên từng ngày",
          loi: "Công viên nước, chiếc xe đạp nhỏ và những chuyến đi đầu tiên cùng bố mẹ.",
          anh: [
            { src: "anh/05-cong-vien-nuoc.jpg", w: 478, h: 640, chuThich: "Hai anh em ở công viên nước", ngay: "" },
            { src: "anh/06-xe-dap.jpg", w: 960, h: 720, chuThich: "Chiếc xe đạp nhỏ", ngay: "" },
            { src: "anh/07-ben-ninh-kieu.jpg", w: 960, h: 719, chuThich: "Cả nhà ở bến Ninh Kiều", ngay: "" }
          ] }
      ] },
    { nhan: "2018 – 2020", lon: "2018", tieuDe: "Lớn lên cùng nhau", khoang: "2018 – 2020", bia: "09-nha-moi",
      moTa: "Một đêm cả nước nhuộm đỏ mừng chiến thắng, và một mái nhà mới đầy nắng để các con dang tay.",
      anh: [
        { src: "anh/08-mua-bong-da.jpg", w: 960, h: 1280, chuThich: "Đi bão mừng chiến thắng", ngay: "2018-12" },
        { src: "anh/09-nha-moi.jpg", w: 1600, h: 1200, chuThich: "Ngày nhận nhà mới", ngay: "2020-03-07" }
      ] },
    { nhan: "2021 – 2022", lon: "2021", tieuDe: "Những chuyến đi", khoang: "2021 – 2022", bia: "10-bien-dao",
      moTa: "Biển xanh, du thuyền trên vịnh, tháp cổ dưới nắng: cả nhà cùng nhau đi qua thật nhiều nơi.",
      anh: [
        { src: "anh/10-bien-dao.jpg", w: 1600, h: 1067, chuThich: "Võng đung đưa bên biển", ngay: "2021-05-16" },
        { src: "anh/11-du-thuyen.jpg", w: 1600, h: 1067, chuThich: "Bến du thuyền", ngay: "2022-06-27" },
        { src: "anh/12-thap-ba.jpg", w: 1067, h: 1600, chuThich: "Trước tháp cổ", ngay: "2022-07-13" }
      ] },
    { nhan: "2023 – 2024", lon: "2023", tieuDe: "Hà Nội & Tết đoàn viên", khoang: "2023 – 2024", bia: "13-ho-guom-dem",
      moTa: "Đêm cuối năm bên Hồ Gươm, mùa hè trên những ngọn đồi, và một cái Tết Giáp Thìn đông đủ cả nhà.",
      anh: [
        { src: "anh/13-ho-guom-dem.jpg", w: 1600, h: 1067, chuThich: "Đêm cuối năm bên Hồ Gươm", ngay: "2023-01-20" },
        { src: "anh/14-thap-rua.jpg", w: 1600, h: 1067, chuThich: "Tháp Rùa lung linh", ngay: "2023-01-20" },
        { src: "anh/15-ho-guom-mua-dong.jpg", w: 1600, h: 1067, chuThich: "Hà Nội mùa đông", ngay: "" },
        { src: "anh/16-lau-dai.jpg", w: 1600, h: 1067, chuThich: "Lâu đài trên đồi", ngay: "2023-07-11" },
        { src: "anh/23-ao-dai-xuan.jpg", w: 1067, h: 1600, chuThich: "Áo dài đón xuân", ngay: "2024-02-04" },
        { src: "anh/24-cun-con.jpg", w: 1067, h: 1600, chuThich: "Cún con ngày Tết", ngay: "2024-02-13" },
        { src: "anh/17-tet-sum-vay.jpg", w: 1600, h: 1067, chuThich: "Tết sum vầy", ngay: "2024-02-13" },
        { src: "anh/25-ca-phe-sang.jpg", w: 1067, h: 1600, chuThich: "Cà phê đầu năm", ngay: "2024-02-14" },
        { src: "anh/26-giua-suong-mo.jpg", w: 1600, h: 900, chuThich: "Giữa sương mờ", ngay: "2024-02-14" },
        { src: "anh/27-ca-phe-tren-nui.jpg", w: 1600, h: 1067, chuThich: "Cà phê ngắm núi", ngay: "2024-02-15" }
      ] },
    { nhan: "2025", lon: "2025", tieuDe: "Đón xuân Ất Tỵ", khoang: "2025", bia: "30-ho-guom-xuan", viTriBia: "50% 6%",
      moTa: "Những phút thảnh thơi, bố mẹ dạo phố đón xuân, chú cún nhỏ theo cả nhà ra Hồ Gươm, và mùa hè hai anh em cùng nhau đi xa.",
      anh: [
        { src: "anh/22-nghi-duong.jpg", w: 1600, h: 1200, chuThich: "Một chút thảnh thơi", ngay: "" },
        { src: "anh/29-mua-xuan.jpg", w: 1067, h: 1600, chuThich: "Mùa xuân của bố mẹ", ngay: "2025-01-30" },
        { src: "anh/30-ho-guom-xuan.jpg", w: 1600, h: 1067, chuThich: "Dạo Hồ Gươm đầu xuân", ngay: "2025-01-30" },
        // Máy ảnh bị mất giờ (ghi nhầm năm 2016); ước đoán hè 2025 theo ngày xuất ảnh 30/08/2025
        { src: "anh/32-ngam-thanh-pho.jpg", w: 1600, h: 1067, chuThich: "Hai anh em ở Hàn Quốc", ngay: "" }
      ] },
    { nhan: "2026", lon: "2026", tieuDe: "Mãi như ngày đầu", khoang: "Xuân · Hạ · Thu 2026", bia: "20-ca-nha", biaToanAnh: true,
      moTa: "",
      nhom: [
        // Hai khu Xuân, Hạ: máy ảnh bị mất giờ, ước đoán theo ngày xuất ảnh (30/4 và 03/5/2026)
        { ten: "Xuân", tieuDe: "Tết Bính Ngọ trong sương",
          loi: "Cả nhà sum họp đầu năm, giữa núi đồi phủ sương.",
          anh: [
            { src: "anh/33-tet-tren-nui.jpg", w: 1600, h: 1067, chuThich: "Tết sum họp trên núi", ngay: "" }
          ] },
        { ten: "Hạ", tieuDe: "Nắng, biển và những bữa tiệc nướng",
          loi: "Những buổi tối quây quần bên bếp than, và một ngày cả nhà đứng giữa trời biển.",
          anh: [
            { src: "anh/34-cun-dao-vuon.jpg", w: 1067, h: 1600, chuThich: "Cún con dạo vườn", ngay: "" },
            { src: "anh/35-tiec-nuong.jpg", w: 1067, h: 1600, chuThich: "Tiệc nướng buổi tối", ngay: "" },
            { src: "anh/36-hai-anh-em-lam-bep.jpg", w: 1600, h: 1067, chuThich: "Hai bố con vào bếp", ngay: "" },
            { src: "anh/37-bo-va-cun.jpg", w: 1067, h: 1600, chuThich: "Bố và cún bên hồ bơi", ngay: "" },
            { src: "anh/38-nu-hon-tren-cau.jpg", w: 1600, h: 1067, chuThich: "Nụ hôn trên cây cầu biển", ngay: "2026-07-05" },
            { src: "anh/39-giua-troi-va-bien.jpg", w: 1600, h: 1067, chuThich: "Giữa trời và biển", ngay: "2026-07-05" },
            { src: "anh/40-hai-nua-cay-cau.jpg", w: 1600, h: 1200, chuThich: "Hai nửa cây cầu", ngay: "2026-07-05" },
            { src: "anh/41-ca-nha-ngam-bien.jpg", w: 1600, h: 1200, chuThich: "Cả nhà ngắm biển", ngay: "2026-07-05" }
          ] },
        { ten: "Thu", tieuDe: "Lại một lần áo cưới",
          loi: "Bao nhiêu năm qua đi, bố mẹ lại khoác áo cưới giữa rừng thông, các con nay đã trưởng thành đứng bên.",
          anh: [
            { src: "anh/18-ao-cuoi.jpg", w: 1067, h: 1600, chuThich: "Lại một lần áo cưới", ngay: "2026-09-01" },
            { src: "anh/19-trai-tim.jpg", w: 1600, h: 1067, chuThich: "Trong khung hình trái tim", ngay: "2026-09-01" },
            { src: "anh/20-ca-nha.jpg", w: 1600, h: 1067, chuThich: "Cả nhà mình", ngay: "2026-09-01" }
          ] }
      ] }
  ];

  // Nhạc nền: mặc định là bản piano nhẹ do trang tự tạo (không cần file).
  // Muốn dùng bài hát riêng: chép file nhạc vào thư mục album rồi ghi tên vào đây, ví dụ: const NHAC = "nhac.mp3";
  const NHAC = "";
  const AM_LUONG = 0.5; // độ to nhạc nền, từ 0 đến 1

  // Ảnh dùng làm nền chuyển động ở phần mở đầu (tên ảnh)
  const ANH_NEN_HERO = ["20-ca-nha", "10-bien-dao", "13-ho-guom-dem", "11-du-thuyen", "17-tet-sum-vay"];
  // 4 ảnh xòe ra ở phần mở đầu
  const ANH_CHONG_HERO = ["02-ngay-cuoi", "08-mua-bong-da", "12-thap-ba", "18-ao-cuoi"];

  // ===== 2. CÔNG CỤ NHỎ =====
  const $ = id => document.getElementById(id);
  const an = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const LA_MA = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Chương không chia khu thì coi như có đúng 1 khu
  for (const c of ALBUM) if (!c.nhom) c.nhom = [{ anh: c.anh }];
  // Gom tất cả ảnh vào một danh sách dài (để lightbox và trình chiếu bấm "tiếp")
  const tatCaAnh = ALBUM.flatMap((c, ci) => c.nhom.flatMap((n, ni) => n.anh.map(a => ({ ...a, ci, ni }))));
  const anhTen = ten => tatCaAnh.find(a => a.src.includes(ten)) || tatCaAnh[0];

  // Dấu ngày kiểu máy ảnh phim: '23 01 20
  function dauNgay(ngay) {
    if (!ngay) return "";
    const [y, m, d] = ngay.split("-");
    return `'${y.slice(2)} ${m}${d ? " " + d : ""}`;
  }
  // Ngày đọc được: 20 · 01 · 2023
  function ngayDep(a) {
    if (!a.ngay) return ALBUM[a.ci].khoang;
    return a.ngay.split("-").reverse().join(" · ");
  }
  // Tách chữ thành từng span để làm hiệu ứng hiện lần lượt
  const tachTu = t => t.split(" ").map((w, k) => `<span style="--k:${k}">${an(w)}</span>`).join(" ");
  // Lời dẫn có xuống dòng (\n): mỗi dòng thành một hàng riêng
  const dongLoi = t => t.split("\n").map(d => `<span class="dong">${an(d)}</span>`).join("");
  // Ảnh nhỏ (thư mục anh/nho) cho lưới ảnh: nhẹ hơn nhiều, cuộn không bị khựng khi giải mã ảnh
  const nho = src => src.replace(/^anh\//, "anh/nho/");

  let nenHero = 0, henGioHero = null; // dùng cho ảnh nền chuyển động ở phần mở đầu
  // ===== NHẠC NỀN PIANO =====
  // Trang tự "chơi" một bản piano nhẹ bằng Web Audio của trình duyệt: không cần file nhạc,
  // không tốn mạng. Bản nhạc được dựng sẵn 1 lần (khoảng 1 phút) rồi phát lặp liền mạch,
  // nên lúc cuộn trang không tốn thêm sức máy.
  // Trình duyệt chỉ cho phát tiếng sau khi người xem bấm / chạm vào trang lần đầu.
  const nhacNen = (() => {
    const nut = $("nut-nhac");
    // Mỗi lần mở web đều có nhạc; bấm nút tắt thì chỉ tắt trong lần xem đó
    localStorage.removeItem("nhacNen");
    let muonPhat = sessionStorage.getItem("nhacNen") !== "tat";
    let ctx = null, tong = null, dangTao = null, theAudio = null, dangPhat = false;

    // Một nốt piano: vài sóng hài tắt dần (sóng cao tắt nhanh hơn) – tiếng mềm như piano/celesta
    function not(ac, ra, t, midi, luc, dai, pan) {
      t = Math.max(0, t);
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const p = ac.createStereoPanner(); p.pan.value = pan; p.connect(ra);
      const HAI = [1, 2, 3, 4, 6], DO = [1, .42, .2, .1, .04];
      const keo = midi < 55 ? 1.7 : midi < 67 ? 1.25 : 1; // nốt trầm ngân lâu hơn
      HAI.forEach((k, j) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = f * k * (1 + 0.0003 * k * k);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(luc * DO[j], t + 0.006);
        g.gain.setTargetAtTime(0, t + 0.006, (1.1 * keo) / Math.pow(k, 0.7));
        g.gain.setTargetAtTime(0, t + dai, 0.22);
        o.connect(g).connect(p);
        o.start(t); o.stop(t + dai + 1.6);
      });
    }

    // Tiếng vang phòng: tạo "âm phản hồi" giả từ nhiễu tắt dần
    function vang(ac, giay) {
      const n = Math.floor(ac.sampleRate * giay), b = ac.createBuffer(2, n, ac.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = b.getChannelData(c);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
      }
      const cv = ac.createConvolver(); cv.buffer = b; return cv;
    }

    // Bản nhạc: Đô trưởng, 66 nhịp/phút, 16 ô nhịp – hợp âm rải tay trái, giai điệu đơn tay phải
    async function dungBanNhac(sr) {
      const NHIP = 60 / 66, O = NHIP * 4, SO_O = 16, DAI = O * SO_O, DUOI = 4;
      const ac = new OfflineAudioContext(2, Math.ceil(sr * (DAI + DUOI)), sr);
      const loc = ac.createBiquadFilter(); loc.type = "lowpass"; loc.frequency.value = 3200;
      const nen = ac.createDynamicsCompressor(); nen.threshold.value = -18; nen.ratio.value = 3;
      const kho = ac.createGain(); kho.gain.value = 0.8;
      const uot = ac.createGain(); uot.gain.value = 0.38;
      const cv = vang(ac, 3.2);
      loc.connect(kho).connect(nen); loc.connect(cv).connect(uot).connect(nen); nen.connect(ac.destination);

      // [nốt trầm, [4 nốt hợp âm]]
      const HOP_AM = [
        [48, [55, 59, 64, 67]], [45, [55, 60, 64, 67]], [41, [57, 60, 64, 69]], [43, [55, 59, 62, 67]],
        [40, [55, 59, 62, 67]], [45, [57, 60, 64, 67]], [38, [57, 60, 62, 65]], [43, [55, 60, 62, 65]],
        [41, [57, 60, 64, 67]], [43, [55, 59, 62, 67]], [40, [55, 59, 62, 64]], [45, [57, 60, 64, 69]],
        [38, [57, 60, 62, 65]], [43, [55, 59, 62, 67]], [41, [57, 60, 64, 67]], [43, [55, 60, 62, 67]]
      ];
      // Giai điệu: [phách bắt đầu, nốt, số phách]
      const GIAI_DIEU = [
        [[0, 76, 1.5], [1.5, 74, .5], [2, 72, 2]], [[0, 72, 1], [1, 71, 1], [2, 69, 2]],
        [[0, 69, 1.5], [1.5, 72, .5], [2, 77, 2]], [[0, 76, 1], [1, 74, 3]],
        [[0, 71, 1.5], [1.5, 72, .5], [2, 74, 2]], [[0, 76, 1], [1, 74, 1], [2, 72, 2]],
        [[0, 74, 1.5], [1.5, 72, .5], [2, 69, 2]], [[0, 71, 2], [2, 74, 2]],
        [[0, 77, 1.5], [1.5, 76, .5], [2, 72, 2]], [[0, 74, 1], [1, 79, 3]],
        [[0, 79, 1.5], [1.5, 77, .5], [2, 76, 2]], [[0, 72, 1], [1, 76, 1], [2, 81, 2]],
        [[0, 77, 1.5], [1.5, 76, .5], [2, 74, 2]], [[0, 71, 1], [1, 74, 1], [2, 79, 2]],
        [[0, 77, 1], [1, 76, 1], [2, 72, 2]], [[0, 74, 4]]
      ];
      // Số ngẫu nhiên cố định (để mỗi lần dựng đều ra cùng một bản)
      let hat = 7;
      const ngauNhien = () => ((hat = (hat * 16807) % 2147483647) / 2147483647);
      const lech = () => (ngauNhien() - 0.5) * 0.016;   // lệch nhịp rất nhỏ cho giống người chơi
      const pan = m => Math.max(-0.35, Math.min(0.35, (m - 62) / 40));

      HOP_AM.forEach(([tram, h], o) => {
        const t0 = o * O;
        not(ac, loc, t0 + lech(), tram, 0.26, O * 0.95, -0.15);
        not(ac, loc, t0 + NHIP * 2 + lech(), tram + 7, 0.14, O * 0.45, -0.1);
        // Rải hợp âm theo móc đơn: 8 nốt mỗi ô nhịp
        [0, 2, 1, 3, 2, 1, 3, 2].forEach((vi, k) => {
          const m = h[vi];
          not(ac, loc, t0 + k * NHIP / 2 + lech(), m, 0.1 + ngauNhien() * 0.04, NHIP * 1.2, pan(m));
        });
        for (const [phach, m, so] of GIAI_DIEU[o]) {
          not(ac, loc, t0 + phach * NHIP + lech(), m, 0.2 + ngauNhien() * 0.04, so * NHIP, pan(m));
        }
      });

      const ra = await ac.startRendering();
      // Gấp phần ngân cuối vào đầu bài để lặp lại không bị hụt tiếng
      const n = Math.floor(sr * DAI), duoi = ra.length - n;
      const lap = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate: sr });
      for (let c = 0; c < 2; c++) {
        const goc = ra.getChannelData(c), moi = lap.getChannelData(c);
        moi.set(goc.subarray(0, n));
        for (let i = 0; i < duoi; i++) moi[i] += goc[n + i];
      }
      return lap;
    }

    // Dựng bản nhạc sẵn ngay khi mở trang (việc này không cần người xem bấm),
    // để lúc bấm "Mở album" là có tiếng luôn. Dựng ở 22050 Hz: nhạc đã lọc mềm
    // dưới 3200 Hz nên nghe không khác, mà nhanh gấp đôi.
    let banNhac = null;
    const dungTruoc = () => (banNhac ||= dungBanNhac(22050));
    if (!NHAC && muonPhat) setTimeout(dungTruoc, 150);

    async function chuanBi() {
      if (NHAC) {
        theAudio = theAudio || Object.assign(new Audio(NHAC), { loop: true, volume: 0 });
        return;
      }
      if (ctx) return dangTao;
      ctx = new AudioContext();
      tong = ctx.createGain(); tong.gain.value = 0; tong.connect(ctx.destination);
      dangTao = dungTruoc().then(buf => {
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true; src.connect(tong); src.start();
      });
      return dangTao;
    }

    function capNhatNut() {
      nut.classList.toggle("on", dangPhat);
      nut.setAttribute("aria-pressed", String(muonPhat));
      nut.setAttribute("aria-label", muonPhat ? "Tắt nhạc nền" : "Bật nhạc nền");
      nut.title = muonPhat ? "Tắt nhạc" : "Bật nhạc";
    }

    async function phat() {
      if (!muonPhat || document.hidden) return;
      await chuanBi();
      if (NHAC) {
        try { await theAudio.play(); } catch { return choBam(); }
        dangPhat = true; capNhatNut();
        let v = theAudio.volume;
        const tang = setInterval(() => { v = Math.min(AM_LUONG, v + 0.02); theAudio.volume = v; if (v >= AM_LUONG) clearInterval(tang); }, 60);
        return;
      }
      if (ctx.state !== "running") { try { await ctx.resume(); } catch {} }
      if (ctx.state !== "running") return choBam();   // chưa được phép phát: chờ người xem bấm
      tong.gain.cancelScheduledValues(ctx.currentTime);
      tong.gain.setTargetAtTime(AM_LUONG, ctx.currentTime, 1.4); // tăng dần cho êm
      dangPhat = true; capNhatNut();
    }

    function dung(tamThoi = false) {
      if (!tamThoi) dangPhat = false;
      if (NHAC && theAudio) { theAudio.pause(); }
      else if (ctx) {
        tong.gain.cancelScheduledValues(ctx.currentTime);
        tong.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
        setTimeout(() => { if (!dangPhat || document.hidden) ctx.suspend(); }, 1600);
      }
      capNhatNut();
    }

    // Chưa được phép phát tiếng: phát ngay ở lần bấm / chạm / gõ phím đầu tiên
    let dangCho = false;
    function choBam() {
      if (dangCho) return;
      dangCho = true;
      const thu = e => {
        if (e.target.closest?.("#nut-nhac")) return; // bấm nút nhạc thì nút tự lo
        for (const ev of ["pointerdown", "keydown", "touchend"]) removeEventListener(ev, thu, true);
        dangCho = false; phat();
      };
      for (const ev of ["pointerdown", "keydown", "touchend"]) addEventListener(ev, thu, true);
    }

    nut.addEventListener("click", () => {
      muonPhat = !muonPhat;
      sessionStorage.setItem("nhacNen", muonPhat ? "bat" : "tat");
      muonPhat ? phat() : dung();
      capNhatNut();
    });
    // Chuyển sang tab khác thì tạm dừng, quay lại thì phát tiếp
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { if (dangPhat) dung(true); }
      else if (dangPhat) phat();
    });
    capNhatNut();
    // Thử phát ngay khi mở web. Nếu trình duyệt chặn (đa số trình duyệt chỉ cho phát
    // tiếng sau cú bấm đầu tiên) thì nhạc sẽ vào ngay ở lần bấm / chạm đầu tiên.
    if (muonPhat) setTimeout(phat, 200);
    return { bat: phat };
  })();

  // ===== 3. MÀN MỞ THIỆP =====
  const intro = $("intro");
  $("intro-meta").textContent = `${ALBUM.length} chương · ${tatCaAnh.length} khoảnh khắc`;
  document.body.classList.add("locked");
  let daMo = false;
  function moThiep() {
    if (daMo) return;
    daMo = true;
    intro.classList.add("open");
    nhacNen.bat(); // mở thiệp thì nhạc piano bắt đầu
    document.body.classList.remove("locked");
    setTimeout(() => document.body.classList.add("ready"), reduce ? 0 : 650);
    setTimeout(() => intro.classList.add("gone"), reduce ? 0 : 1700);
    batNenHero();
  }
  // Thiệp luôn chờ người xem bấm "Mở album" (bấm chỗ nào trên thiệp cũng được):
  // cú bấm đó cho phép trình duyệt phát nhạc, nên album mở ra là có nhạc ngay.
  intro.addEventListener("click", moThiep);
  addEventListener("keydown", e => { if (!daMo && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); moThiep(); } });
  // Không còn tự mở: kể cả khi máy bật "giảm chuyển động", thiệp vẫn chờ người xem bấm.

  // ===== 4. PHẦN MỞ ĐẦU: ảnh nền chuyển động + chồng ảnh =====
  const heroBg = $("hero-bg");
  heroBg.innerHTML = ANH_NEN_HERO.map((n, i) =>
    `<div class="slide${i === 0 ? " on" : ""}"><img src="${anhTen(n).src}" alt="" ${i ? 'loading="lazy"' : ""}></div>`).join("");
  function batNenHero() {
    if (reduce || henGioHero) return;
    const cacTam = heroBg.children;
    const vungHero = document.querySelector(".hero");
    henGioHero = setInterval(() => {
      if (vungHero.classList.contains("off") || document.hidden) return; // không thấy thì không đổi ảnh
      cacTam[nenHero].classList.remove("on");
      nenHero = (nenHero + 1) % cacTam.length;
      cacTam[nenHero].classList.add("on");
    }, 6500);
  }

  const viTri = [
    { x: "-40%", y: "-10%", r: "-9deg" }, { x: "36%", y: "-16%", r: "7deg" },
    { x: "-8%", y: "12%", r: "-2deg" }, { x: "30%", y: "20%", r: "10deg" }
  ];
  $("hero-stack").innerHTML = ANH_CHONG_HERO.map((n, i) => {
    const a = anhTen(n);
    return `<figure class="pol" style="--x:${viTri[i].x};--y:${viTri[i].y};--r:${viTri[i].r};animation-delay:${0.5 + i * 0.22}s">
      <div class="ph"><img src="${nho(a.src)}" alt="" decoding="async" style="object-position:50% 30%"></div>
      <figcaption>${an(a.chuThich)}</figcaption>
    </figure>`;
  }).join("");

  // ===== 5. THANH CHỌN CHƯƠNG =====
  $("years").innerHTML = ALBUM.map((c, ci) =>
    `<a href="#chuong-${ci + 1}" data-ci="${ci}"><small>${LA_MA[ci]}</small>${an(c.nhan)}</a>`).join("");

  // ===== 6. VẼ CÁC CHƯƠNG =====
  let stt = 0;
  $("hanh-trinh").innerHTML = ALBUM.map((c, ci) => {
    const bia = anhTen(c.bia);
    const toan = c.biaToanAnh;
    return `
    <section class="chapter" id="chuong-${ci + 1}" data-ci="${ci}">
      <div class="band${toan ? " toan-anh" : ""}${c.viTriBia ? " co-dinh" : ""}${c.chuDuoi ? " chu-duoi" : ""}">
        <div class="band-bg"><img src="${bia.src}"${c.viTriBia ? ` style="object-position:${c.viTriBia}"` : ""} alt="" loading="lazy" decoding="async"></div>
        <div class="band-bars"></div>
        <div class="band-title">
          <p class="band-no">Chương ${LA_MA[ci]}</p>
          <div class="band-year foil">${an(c.lon)}</div>
          <h2 class="band-h">${tachTu(c.tieuDe)}</h2>
          <svg class="divider" aria-hidden="true"><use href="#chia"/></svg>
          <p class="band-range">${an(c.khoang)}</p>
        </div>
      </div>
      <div class="chapter-body">
        ${c.moTa ? `<p class="chapter-desc reveal">${an(c.moTa)}</p>` : ""}
        ${c.nhom.map(n => `
        <div class="nhom${n.khung ? " khung" : ""}">
          ${n.ten ? `<header class="nhom-head reveal">
            <p class="nhom-ten">${an(n.ten)}</p>
            <h3>${an(n.tieuDe || "")}</h3>
            <svg class="divider" aria-hidden="true"><use href="#chia"/></svg>
            ${n.loi ? `<p class="nhom-loi${n.loi.includes("\n") ? " nhieu-dong" : ""}"><span>${dongLoi(n.loi)}</span></p>` : ""}
          </header>` : ""}
          <div class="grid">
          ${n.anh.map((a, i) => `
            <button class="pol reveal" type="button" data-i="${stt++}" style="--ar:${(a.w / a.h).toFixed(3)};--d:${(i * 0.12).toFixed(2)}s" aria-label="Xem ảnh: ${an(a.chuThich)}">
              <div class="ph"><img src="${nho(a.src)}" alt="${an(a.chuThich)}" width="${a.w}" height="${a.h}" loading="lazy" decoding="async">${a.ngay ? `<span class="stamp">${dauNgay(a.ngay)}</span>` : ""}</div>
              <figcaption>${an(a.chuThich)}</figcaption>
            </button>`).join("")}
          </div>
        </div>`).join("")}
      </div>
    </section>`;
  }).join("");

  // ===== 7. HIỆU ỨNG KHI CUỘN =====
  // Hiệu ứng chạy cả khi cuộn xuống lẫn cuộn lên: phần nào ra khỏi màn hình thì "cất" lại,
  // lần sau cuộn tới (từ dưới lên hay từ trên xuống) lại hiện ra lần nữa.
  // Ra khỏi phía trên màn hình thì cất ở phía trên (class "tren"), nên lúc cuộn ngược lên
  // ảnh sẽ trượt xuống từ trên – đúng chiều đang cuộn.
  const canhGac = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) e.target.classList.add("in");
  }, { threshold: 0.12 });
  // Vùng rộng hơn màn hình nửa trang mỗi phía: ra khỏi vùng này thì cất lại (người xem không thấy),
  // sắp vào lại thì đặt sẵn hướng xuất hiện theo chiều đang cuộn.
  const canhXa = new IntersectionObserver(entries => {
    for (const e of entries) {
      const el = e.target;
      if (!e.isIntersecting) el.classList.remove("in");
      else if (!el.classList.contains("in")) el.classList.toggle("tren", e.boundingClientRect.top < 0);
    }
  }, { rootMargin: "50% 0px 50% 0px" });
  document.querySelectorAll(".reveal").forEach(el => {
    if (reduce) return el.classList.add("in");
    canhXa.observe(el); canhGac.observe(el);
  });

  // Băng tiêu đề chương: "mở màn" mỗi lần cuộn tới, khép rèm lại khi đã đi khuất hẳn
  const canhBang = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting && e.intersectionRatio >= 0.3) e.target.classList.add("in");
      else if (!e.isIntersecting) e.target.classList.remove("in");
    }
  }, { threshold: [0, 0.3] });
  document.querySelectorAll(".band").forEach(el => reduce ? el.classList.add("in") : canhBang.observe(el));

  // Chữ nhũ vàng chỉ lấp lánh khi đang nằm trên màn hình
  const canhNhu = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle("live", e.isIntersecting);
  });
  if (!reduce) document.querySelectorAll("main .foil").forEach(el => canhNhu.observe(el));

  // Phần mở đầu ra khỏi màn hình thì dừng ảnh nền và các chuyển động trong đó
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([e]) => hero.classList.toggle("off", !e.isIntersecting)).observe(hero);

  // ----- Xử lý khi cuộn -----
  // Bí quyết cho mượt: đo vị trí các phần MỘT LẦN (và khi đổi kích thước),
  // còn lúc cuộn chỉ dùng scrollY để tính rồi đặt transform – không bắt trình duyệt đo lại bố cục.
  const thanhTienDo = $("progress-bar");
  const cacChuong = [...document.querySelectorAll(".chapter")];
  const cacBang = [...document.querySelectorAll(".band")];
  const nutChuong = [...document.querySelectorAll(".years a")];
  const thanhNam = $("years");
  const heroInner = document.querySelector(".hero-inner");
  // Trình duyệt hỗ trợ hiệu ứng theo cuộn bằng CSS thì để CSS lo (mượt hơn), JS khỏi làm
  const cssLoCuon = CSS.supports?.("animation-timeline: view()") && !reduce;
  let doCao = 1, caoMH = innerHeight, viTriBang = [], viTriChuong = [], chuongTruoc = null, dangCho = false;

  function doKichThuoc() {
    const y = scrollY;
    caoMH = innerHeight;
    doCao = Math.max(1, document.documentElement.scrollHeight - caoMH);
    viTriBang = cacBang.filter(b => !b.matches(".toan-anh, .co-dinh")).map(b => {
      const r = b.getBoundingClientRect();
      return { anh: b.firstElementChild, tren: r.top + y, cao: r.height };
    });
    viTriChuong = cacChuong.map(c => c.getBoundingClientRect().top + y);
    capNhatKhiCuon();
  }

  function capNhatKhiCuon() {
    dangCho = false;
    const y = scrollY;
    if (!cssLoCuon) thanhTienDo.style.transform = `scaleX(${Math.min(1, y / doCao)})`;

    if (!reduce && !cssLoCuon) {
      // Chữ phần mở đầu trôi chậm hơn khi cuộn (hiệu ứng chiều sâu)
      if (y < caoMH * 1.2) heroInner.style.transform = `translate3d(0, ${(y * 0.25).toFixed(1)}px, 0)`;
      // Ảnh nền băng chương trôi ngược chiều cuộn – chỉ băng đang thấy trên màn hình
      for (const b of viTriBang) {
        if (b.tren > y + caoMH || b.tren + b.cao < y) continue;
        const lech = (b.tren - y + b.cao / 2 - caoMH / 2) / caoMH;
        b.anh.style.transform = `translate3d(0, ${(lech * -12).toFixed(2)}%, 0)`;
      }
    }

    // Chương đang xem: chương cuối cùng có đầu đã qua giữa màn hình
    let hienTai = -1;
    viTriChuong.forEach((tren, ci) => { if (tren < y + caoMH * 0.5) hienTai = ci; });
    if (hienTai !== chuongTruoc) {
      chuongTruoc = hienTai;
      nutChuong.forEach((a, ci) => a.classList.toggle("on", ci === hienTai));
      const nut = nutChuong[hienTai];
      if (nut) thanhNam.scrollTo({ left: nut.offsetLeft - (thanhNam.clientWidth - nut.offsetWidth) / 2, behavior: "smooth" });
    }
  }
  addEventListener("scroll", () => { if (!dangCho) { dangCho = true; requestAnimationFrame(capNhatKhiCuon); } }, { passive: true });
  // Đo lại khi cửa sổ đổi cỡ, khi font/ảnh tải xong làm trang dài ra
  let henDo = null;
  const doLai = () => { clearTimeout(henDo); henDo = setTimeout(doKichThuoc, 120); };
  addEventListener("resize", doLai);
  addEventListener("load", doKichThuoc);
  document.fonts?.ready.then(doKichThuoc);
  new ResizeObserver(doLai).observe(document.body);
  doKichThuoc();

  // ----- Cuộn bằng con lăn chuột mượt kiểu quán tính (như các trang quảng cáo) -----
  // Mỗi nấc lăn không nhảy cụt mà trượt dần tới vị trí mới. Chỉ dùng cho chuột trên máy tính;
  // điện thoại / màn hình cảm ứng giữ nguyên cách cuộn của máy.
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    let dich = scrollY, hienTaiY = scrollY, dangTruot = false, lanTruoc = 0;
    const html = document.documentElement;
    const cuoiTrang = () => html.scrollHeight - innerHeight;
    function truot(t) {
      const dt = Math.min(64, t - (lanTruoc || t - 16.7));
      lanTruoc = t;
      hienTaiY += (dich - hienTaiY) * (1 - Math.pow(1 - 0.13, dt / 16.7));
      if (Math.abs(dich - hienTaiY) < 0.6) { hienTaiY = dich; dangTruot = false; }
      scrollTo({ top: hienTaiY, behavior: "instant" });
      if (dangTruot) requestAnimationFrame(truot); else lanTruoc = 0;
    }
    addEventListener("wheel", e => {
      // Bỏ qua: phóng to (Ctrl), cuộn ngang, đang mở thiệp / xem ảnh / trình chiếu
      if (e.ctrlKey || e.defaultPrevented || document.body.classList.contains("locked")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!dangTruot) { dich = hienTaiY = scrollY; }
      const buoc = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
      dich = Math.max(0, Math.min(cuoiTrang(), dich + buoc));
      if (!dangTruot) { dangTruot = true; requestAnimationFrame(truot); }
    }, { passive: false });
    // Người dùng kéo thanh cuộn / bấm phím / bấm link: dừng trượt, theo vị trí mới
    const dungTruot = () => { dangTruot = false; dich = hienTaiY = scrollY; };
    addEventListener("keydown", dungTruot);
    addEventListener("mousedown", dungTruot);
    document.addEventListener("click", e => { if (e.target.closest('a[href^="#"]')) dungTruot(); });
  }

  // ===== 8. KHUNG XEM ẢNH TO (LIGHTBOX) =====
  const lb = $("lightbox"), lbImg = $("lb-img"), lbCap = $("lb-cap"), lbCount = $("lb-count");
  let dangXem = 0, nutTruocDo = null;

  function hienAnh(i, coHieuUng = true) {
    dangXem = (i + tatCaAnh.length) % tatCaAnh.length;
    const a = tatCaAnh[dangXem];
    const doiAnh = () => {
      lbImg.src = a.src;
      lbImg.alt = a.chuThich;
      lbCap.textContent = a.chuThich;
      lbCount.textContent = `${ngayDep(a)} · ${dangXem + 1}/${tatCaAnh.length}`;
      lbImg.classList.remove("swap-out", "swap-in");
      void lbImg.offsetWidth;
      lbImg.classList.add("swap-in");
    };
    if (coHieuUng && !reduce) { lbImg.classList.add("swap-out"); setTimeout(doiAnh, 230); }
    else doiAnh();
  }
  function moLightbox(i) {
    nutTruocDo = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("locked");
    hienAnh(i, false);
    $("lb-close").focus();
  }
  function dongLightbox() {
    lb.hidden = true;
    document.body.classList.remove("locked");
    nutTruocDo?.focus?.();
  }
  $("hanh-trinh").addEventListener("click", e => {
    const nut = e.target.closest(".pol");
    if (nut) moLightbox(Number(nut.dataset.i));
  });
  $("lb-close").addEventListener("click", dongLightbox);
  $("lb-prev").addEventListener("click", () => hienAnh(dangXem - 1));
  $("lb-next").addEventListener("click", () => hienAnh(dangXem + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-img")) dongLightbox(); });

  // ===== 9. RẠP CHIẾU – TRÌNH CHIẾU KIỂU PHIM QUẢNG CÁO =====
  // Kịch bản: thẻ mở đầu → (thẻ chương → các ảnh của chương) × số chương → thẻ kết
  const THOI_GIAN = { anh: 5600, the: 3800, nhom: 4200, mo: 4400, ket: 6000 };
  const KICH_BAN = [{ loai: "mo" }];
  let demAnh = 0;
  ALBUM.forEach((c, ci) => {
    KICH_BAN.push({ loai: "the", ci });
    c.nhom.forEach((n, ni) => {
      if (n.ten) KICH_BAN.push({ loai: "nhom", ci, ni });
      n.anh.forEach(() => KICH_BAN.push({ loai: "anh", i: demAnh++ }));
    });
  });
  KICH_BAN.push({ loai: "ket" });

  const cinema = $("cinema"), lower = $("cn-lower"), leak = $("cn-leak"), progress = $("cn-progress");
  const lop = [$("cn-a"), $("cn-b")];
  const CHUYEN = ["t-fade", "t-wipe", "t-zoom", "t-iris", "t-fade", "t-blinds"];
  const KEN_BURNS = ["kb-in", "kb-left", "kb-out", "kb-up"];
  let buoc = -1, lopDang = 0, henGio = null, batDauLuc = 0, conLai = 0, dangDung = false;

  progress.innerHTML = KICH_BAN.map(b => `<i class="${b.loai === "anh" ? "" : "card"}"></i>`).join("");
  const vach = [...progress.children];

  const goc4 = `<svg class="corner tl"><use href="#goc"/></svg><svg class="corner tr"><use href="#goc"/></svg>
    <svg class="corner bl"><use href="#goc"/></svg><svg class="corner br"><use href="#goc"/></svg>`;

  function noiDung(b) {
    if (b.loai === "anh") {
      const a = tatCaAnh[b.i];
      // Ảnh gần cùng tỉ lệ màn hình thì phủ kín; ảnh dọc thì đặt giữa trên nền mờ
      const vua = Math.abs(Math.log((a.w / a.h) / (innerWidth / innerHeight))) < 0.35;
      return { fit: !vua, html: `<img class="cn-blur" src="${nho(a.src)}" alt=""><img class="cn-main" src="${a.src}" alt="${an(a.chuThich)}">` };
    }
    let trong = "";
    if (b.loai === "mo") trong = `
      <p class="no anim" style="--k:0">Album gia đình</p>
      <div class="big foil anim" style="--k:1">Nhà Mình</div>
      <p class="title anim" style="--k:2">Những ngày bên nhau</p>
      <svg class="divider anim" style="--k:3"><use href="#chia"/></svg>`;
    if (b.loai === "the") {
      const c = ALBUM[b.ci];
      trong = `
      <p class="no anim" style="--k:0">Chương ${LA_MA[b.ci]}</p>
      <div class="big foil anim" style="--k:1">${an(c.lon)}</div>
      <p class="title anim" style="--k:2">${an(c.tieuDe)}</p>
      <svg class="divider anim" style="--k:3"><use href="#chia"/></svg>
      <p class="sub anim" style="--k:4">${an(c.khoang)}</p>`;
    }
    if (b.loai === "nhom") {
      const n = ALBUM[b.ci].nhom[b.ni];
      trong = `
      <p class="no anim" style="--k:0">Chương ${LA_MA[b.ci]} · ${an(n.ten)}</p>
      <p class="title anim" style="--k:1">${an(n.tieuDe || "")}</p>
      <svg class="divider anim" style="--k:2"><use href="#chia"/></svg>
      ${n.loi ? `<p class="hand anim nhieu-dong" style="--k:3"><span>${dongLoi(n.loi)}</span></p>` : ""}`;
    }
    if (b.loai === "ket") trong = `
      <p class="hand anim" style="--k:0">và câu chuyện vẫn còn tiếp tục…</p>
      <div class="big foil anim" style="--k:1">Nhà Mình</div>
      <svg class="divider anim" style="--k:2"><use href="#chia"/></svg>
      <p class="sub anim" style="--k:3">${tatCaAnh.length} khoảnh khắc · ${ALBUM.length} chương</p>`;
    return { fit: false, html: `<div class="cn-card"><div class="frame">${goc4}</div><div>${trong}</div></div>` };
  }

  function chieuBuoc(n) {
    buoc = Math.max(0, Math.min(KICH_BAN.length - 1, n));
    const b = KICH_BAN[buoc];
    const thoiGian = THOI_GIAN[b.loai];
    const cu = lop[lopDang];
    lopDang = 1 - lopDang;
    const moi = lop[lopDang];
    const nd = noiDung(b);

    // Lớp mới: đặt nội dung, chọn kiểu chuyển cảnh + hướng Ken Burns
    moi.className = "cn-slide";
    moi.innerHTML = nd.html;
    moi.style.setProperty("--kb", KEN_BURNS[buoc % KEN_BURNS.length]);
    moi.style.setProperty("--dur", (thoiGian + 1600) + "ms");
    void moi.offsetWidth;
    moi.classList.add("active", b.loai === "anh" ? CHUYEN[buoc % CHUYEN.length] : "t-fade");
    if (nd.fit) moi.classList.add("fit");
    cu.classList.remove("active");
    if (cu.innerHTML) cu.classList.add("leave");
    setTimeout(() => { if (!cu.classList.contains("active")) { cu.className = "cn-slide"; cu.innerHTML = ""; } }, 1500);

    // Vệt lóa sáng khi sang chương mới
    if (b.loai !== "anh") { leak.classList.remove("flash"); void leak.offsetWidth; leak.classList.add("flash"); }

    // Chú thích lower-third
    lower.classList.remove("show");
    if (b.loai === "anh") {
      const a = tatCaAnh[b.i];
      $("cn-cap").textContent = a.chuThich;
      const khu = ALBUM[a.ci].nhom[a.ni].ten;
      $("cn-meta").textContent = `Chương ${LA_MA[a.ci]}${khu ? " · " + khu : ""} · ${ngayDep(a)}`;
      void lower.offsetWidth;
      lower.classList.add("show");
    }

    // Thanh tiến độ
    vach.forEach((v, k) => { v.classList.toggle("done", k < buoc); v.classList.remove("now"); });
    progress.style.setProperty("--dur", thoiGian + "ms");
    void progress.offsetWidth;
    vach[buoc].classList.add("now");

    // Tải trước ảnh kế tiếp cho mượt
    const sau = KICH_BAN[buoc + 1];
    if (sau && sau.loai === "anh") new Image().src = tatCaAnh[sau.i].src;

    // Hẹn giờ sang bước sau
    clearTimeout(henGio);
    conLai = thoiGian;
    if (buoc === KICH_BAN.length - 1) { conLai = 0; return; } // dừng ở thẻ kết
    if (!dangDung) hen();
  }
  function hen() {
    batDauLuc = performance.now();
    henGio = setTimeout(() => chieuBuoc(buoc + 1), conLai);
  }
  function tamDung(dung) {
    dangDung = dung;
    cinema.classList.toggle("paused", dung);
    $("cn-pause").textContent = dung ? "▶" : "❚❚";
    $("cn-pause").setAttribute("aria-label", dung ? "Chạy tiếp" : "Tạm dừng");
    if (dung) { clearTimeout(henGio); conLai = Math.max(0, conLai - (performance.now() - batDauLuc)); }
    else { if (buoc < KICH_BAN.length - 1) hen(); }
  }

  function moRapChieu(tuBuoc = 0) {
    nutTruocDo = document.activeElement;
    cinema.hidden = false;
    document.body.classList.add("locked");
    cinema.requestFullscreen?.().catch(() => {});
    lop.forEach(l => { l.className = "cn-slide"; l.innerHTML = ""; });
    dangDung = false; cinema.classList.remove("paused"); $("cn-pause").textContent = "❚❚";
    nhacNen.bat(); // đang có nhạc nền thì giữ nguyên, chưa có thì bật
    chieuBuoc(tuBuoc);
    $("cn-close").focus();
    choNghi();
  }
  function dongRapChieu() {
    clearTimeout(henGio);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    cinema.hidden = true;
    document.body.classList.remove("locked");
    nutTruocDo?.focus?.();
  }
  const sangBuoc = n => {
    if (n >= KICH_BAN.length) n = 0; // hết thì chiếu lại từ đầu
    chieuBuoc(n);
  };

  for (const id of ["play-top", "play-hero", "play-end"]) $(id).addEventListener("click", () => moRapChieu(0));
  $("cn-close").addEventListener("click", dongRapChieu);
  $("cn-prev").addEventListener("click", () => sangBuoc(buoc - 1));
  $("cn-next").addEventListener("click", () => sangBuoc(buoc + 1));
  $("cn-pause").addEventListener("click", () => tamDung(!dangDung));
  // Bấm vào giữa màn hình để tạm dừng / chạy tiếp
  $("cn-a").parentElement.addEventListener("click", () => tamDung(!dangDung));

  // Ẩn nút điều khiển khi không động chuột
  let henNghi = null;
  function choNghi() {
    cinema.classList.remove("idle");
    clearTimeout(henNghi);
    henNghi = setTimeout(() => cinema.classList.add("idle"), 2600);
  }
  cinema.addEventListener("mousemove", choNghi);
  cinema.addEventListener("touchstart", choNghi, { passive: true });

  // ===== 10. BÀN PHÍM VÀ VUỐT =====
  addEventListener("keydown", e => {
    if (!cinema.hidden) {
      if (e.key === "Escape") dongRapChieu();
      if (e.key === "ArrowLeft") sangBuoc(buoc - 1);
      if (e.key === "ArrowRight") sangBuoc(buoc + 1);
      if (e.key === " ") { e.preventDefault(); tamDung(!dangDung); }
      choNghi();
      return;
    }
    if (!lb.hidden) {
      if (e.key === "Escape") dongLightbox();
      if (e.key === "ArrowLeft") hienAnh(dangXem - 1);
      if (e.key === "ArrowRight") hienAnh(dangXem + 1);
      return;
    }
    if (!daMo && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); moThiep(); }
  });
  // Thoát toàn màn hình bằng nút của trình duyệt thì vẫn giữ trình chiếu – không cần xử lý thêm

  function ganVuot(el, trai, phai) {
    let x0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) (dx < 0 ? phai : trai)();
      x0 = null;
    });
  }
  ganVuot(lb, () => hienAnh(dangXem - 1), () => hienAnh(dangXem + 1));
  ganVuot(cinema, () => sangBuoc(buoc - 1), () => sangBuoc(buoc + 1));
}
