import { bumperImages, customLogoExamples } from "./images";
import type { BumperOverride } from "./types";

export const vietnameseBumperOverride: BumperOverride = {
  title: "Bánh tạ bumper cao su thi đấu phi 50, đường kính 450 mm",
  description: "Bánh tạ bumper cao su đặc: đường kính 450 mm, lõi thép phi 50, sai số trong 10 g. In chữ FITNESS, chỉ số kg hoặc logo riêng.",
  h1: "Bánh tạ bumper cao su thi đấu – nhận in logo cho phòng gym và đại lý",
  intro: "Dòng bánh tạ bumper kiểu thi đấu dùng thân cao su đặc, đường kính ngoài 450 mm và lỗ tâm 50 mm có lõi thép. Sai lệch so với khối lượng ghi trên bánh nằm trong 10 g, phù hợp để chủ phòng gym, đại lý nhập khẩu và đơn vị đặt hàng theo thương hiệu riêng đưa vào hồ sơ mua hàng.",
  categorySummary: "Bánh tạ cao su đường kính 450 mm, lỗ tâm 50 mm có lõi thép, sai số khối lượng trong 10 g.",
  updatedAt: "2026-12-08",
  ...bumperImages("Bộ bánh tạ cao su nhiều màu in chữ FITNESS", [
    "Bánh tạ xám 5 kg với số cân nặng ở hai bên lõi thép",
    "Bánh tạ cao su 10 kg màu xanh lá, mặt in số và chữ KG",
    "Bánh tạ vàng 15 kg với lỗ tâm có lõi thép",
    "Bánh tạ bumper cao su 20 kg màu xanh dương, lõi thép phi 50",
    "Bánh tạ cao su đỏ 25 kg, số cân nặng in lớn trên mặt bánh",
  ]),
  specs: {
    caption: "Quy cách bánh tạ cao su phi 50",
    columns: ["Hạng mục", "Quy cách"],
    rows: [
      ["Đường kính ngoài", "450 mm"],
      ["Lỗ tâm", "50 mm, lõi thép"],
      ["Sai số khối lượng", "Trong 10 g"],
      ["Mức tạ", "5, 10, 15, 20 và 25 kg"],
      ["Thân bánh", "Cao su đặc"],
      ["Bản in tiêu chuẩn", "Chữ FITNESS hoặc chỉ in số kg"],
    ],
  },
  colours: ["5 kg — xám", "10 kg — xanh lá", "15 kg — vàng", "20 kg — xanh dương", "25 kg — đỏ"],
  faqs: [
    { question: "Đường kính ngoài của bánh tạ là bao nhiêu?", answer: "Đường kính ngoài là 450 mm." },
    { question: "Có lắp vừa đòn olympic phi 50 không?", answer: "Có, bánh có lỗ tâm 50 mm với lõi thép. Quý khách có thể thử lắp trên đòn dự kiến sử dụng khi duyệt mẫu." },
    { question: "Có thể đặt màu ngoài bảng màu tiêu chuẩn không?", answer: "Có. Quý khách gửi mẫu màu để hai bên thống nhất trước khi sản xuất." },
    { question: "Quy trình in logo riêng gồm những bước nào?", answer: "Nhà máy lên bản mô phỏng vị trí và kích thước logo. Quý khách duyệt bản mô phỏng rồi nhà máy mới làm khuôn và sản xuất." },
    { question: "Số lượng đặt hàng tối thiểu là bao nhiêu?", answer: "Số lượng tối thiểu được xác nhận theo từng sản phẩm và quy cách." },
    { question: "Có thể đến thăm nhà máy không?", answer: "Quý khách có thể đến thăm nhà máy và bố trí kiểm tra hàng trước khi xuất." },
  ],
  customSections: [
    {
      id: "logo", heading: "In logo riêng lên bánh tạ: duyệt mẫu, làm khuôn, sản xuất",
      body: "Khi đặt bánh tạ phòng gym theo nhận diện riêng, quý khách gửi tệp logo và nêu vị trí mong muốn. Thời gian làm khuôn và phí khuôn nếu có được xác nhận khi báo giá.",
      steps: ["Nhà máy dựng bản mô phỏng thể hiện vị trí và kích thước logo trên mặt bánh.", "Quý khách đối chiếu với nhận diện thương hiệu và duyệt bản mô phỏng.", "Nhà máy làm khuôn theo bản đã duyệt.", "Nhà máy sản xuất bánh tạ mang logo đã thống nhất."],
      links: [{ href: "/vi/blog/tuy-chinh-logo-ta-tay-banh-ta", label: "Các cách đưa logo lên tạ tay và bánh tạ" }],
      examples: customLogoExamples([
        "Bánh tạ bumper xanh nhạt 5 kg in logo riêng phía trên và phía dưới lõi thép",
        "Bánh tạ bumper hồng 10 kg in logo riêng với phối màu theo yêu cầu",
        "Bánh tạ bumper cam 20 kg in logo riêng ở phía trên và phía dưới mặt bánh",
      ]),
    },
    {
      id: "construction", heading: "Bánh tạ bumper khác bánh tạ gang bọc cao su thế nào?",
      body: "Ở bánh tạ gang bọc cao su, gang tạo thành thân bánh, còn cao su là lớp bọc ngoài. Thân bánh bumper của dòng này là cao su đặc, với lõi thép ở lỗ tâm để lắp vào đòn tạ.",
      links: [{ href: "/vi/blog/bumper-plate-tap-luyen-va-thi-dau", label: "Tiêu chí chọn bánh bumper tập luyện hay thi đấu" }],
    },
    {
      id: "specifications", heading: "Thông số và mã màu 5–25 kg", show: ["specs", "colours", "gallery"],
      afterTable: "Bánh tạ màu có số lớn phía trên chữ KG ở hai vị trí chín giờ và ba giờ. Quý khách có thể chọn bản FITNESS, bản chỉ ghi khối lượng hoặc đặt màu riêng.",
    },
    {
      id: "weight", heading: "Sai số trong 10 g",
      body: "Khi nghiệm thu, lấy số kg ghi trên bánh làm mốc và đối chiếu với kết quả cân thực tế. Mức chênh lệch nằm trong 10 g. Quý khách có thể ghi cả khối lượng danh định và số cân thực tế vào phiếu kiểm.",
    },
    {
      id: "surface", heading: "Bề mặt chống mài mòn, trầy xước",
      body: "Mặt cao su chịu mài mòn và trầy xước, giúp bánh giữ được vẻ đồng đều trên giá tạ. Đây là một lý do các đại lý tiếp tục đặt bổ sung.\n\n### Đối chiếu mẫu khi chọn nhà cung cấp",
      list: ["Thử bánh tạ olympic trên đòn của phòng gym và xem kỹ phần lõi thép.", "Yêu cầu nhà cung cấp ghi rõ mức sai lệch khối lượng dùng để nghiệm thu.", "Đặt các mẫu cạnh nhau để xem màu, độ rõ của số kg và vị trí logo; chốt cách đóng gói trước khi đặt."],
    },
    {
      id: "import", heading: "Nhập hàng: FOB/EXW, cảng Thanh Đảo/Thiên Tân, mẫu miễn phí",
      body: "Đơn hàng thường theo FOB hoặc EXW, qua cảng Thanh Đảo hoặc Thiên Tân. Quý khách có thể chỉ định đơn vị giao nhận. Điều kiện nhận mẫu miễn phí được xác nhận khi quý khách gửi yêu cầu.",
      links: [{ href: "/vi/nha-may", label: "Tìm hiểu nhà máy tại Sơn Đông" }],
    },
    { id: "faq", heading: "Câu hỏi thường gặp", show: ["faq"] },
    {
      id: "inquiry", heading: "Gửi yêu cầu nhập bánh tạ", show: ["inquiry"],
      body: "Quý khách vui lòng gửi số lượng theo từng mức tạ, tệp logo nếu có, yêu cầu đóng gói và địa điểm giao hàng.",
      links: [{ href: "/vi/lien-he", label: "Liên hệ PowerBaseFit về đơn hàng" }],
    },
  ],
};
