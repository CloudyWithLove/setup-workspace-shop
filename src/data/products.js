export const products = [
  {
    id: "p1",
    name: "Ghế Công Thái Học Ergonomic",
    price: 4500000,
    image:
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=1200&q=80",
    description:
      "Ghế lưới thoáng khí, hỗ trợ cột sống, tựa đầu 3D điều chỉnh đa chiều giúp ngồi làm việc lâu không mỏi.",
    specs: ["Lưới siêu thoáng", "Kê tay 3D", "Ngả lưng 135°", "Chân hợp kim"],
  },
  {
    id: "p2",
    name: "Bàn Nâng Hạ Thông Minh",
    price: 6500000,
    image:
      "https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&w=1200&q=80",
    description:
      "Bàn làm việc thông minh thay đổi chiều cao bằng nút bấm, động cơ kép êm ái, ghi nhớ 4 vị trí linh hoạt.",
    specs: ["Động cơ kép", "Tải trọng 120kg", "Nhớ 4 vị trí", "Mặt gỗ tự nhiên"],
  },
  {
    id: "p3",
    name: "Đèn Treo Màn Hình Chống Lóa",
    price: 1150000,
    image:
      "https://images.unsplash.com/photo-1600494603989-9650cf6ddd3d?auto=format&fit=crop&w=1200&q=80",
    description:
      "Đèn LED treo màn hình chống chói, bảo vệ mắt. Điều chỉnh được độ sáng và nhiệt độ màu thông minh.",
    specs: ["Chống loá màn hình", "Nhiệt màu 2700K-6500K", "Phím cảm ứng", "Nhôm nguyên khối"],
  },
  {
    id: "p4",
    name: "Giá Đỡ Laptop Tản Nhiệt Nhôm",
    price: 450000,
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80",
    description:
      "Giá đỡ laptop hợp kim nhôm cao cấp, gấp gọn tiện lợi, giúp tản nhiệt tốt và nâng tầm nhìn chuẩn tư thế.",
    specs: ["Nhôm nguyên khối", "Gập gọn linh hoạt", "Tải trọng 15kg", "Đệm silicon chống trượt"],
  },
  {
    id: "p5",
    name: "Giá Treo Màn Hình (Monitor Arm)",
    price: 850000,
    image:
      "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?auto=format&fit=crop&w=1200&q=80",
    description:
      "Giá treo màn hình trợ lực lò xo khí nén, giúp điều chỉnh tầm nhìn chuẩn xác, bảo vệ đốt sống cổ và giải phóng không gian mặt bàn.",
    specs: ["Tải trọng 9kg", "Xoay 360 độ", "Lò xo khí nén", "Chuẩn VESA"],
  },
  {
    id: "p6",
    name: "Chuột Công Thái Học Dáng Đứng",
    price: 1250000,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80",
    description:
      "Thiết kế dáng đứng tự nhiên giúp giảm áp lực lên cổ tay, phòng chống hội chứng ống cổ tay hiệu quả cho người dùng máy tính cường độ cao.",
    specs: ["Thiết kế góc dọc 57°", "Cảm biến quang học 4000 DPI", "Pin sạc Type-C", "Kết nối đa thiết bị"],
  }
];

export const formatVND = (n) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(n);