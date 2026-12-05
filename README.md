# Saltline: Dead Frequency — Sniper Assassin

Game bắn tỉa góc nhìn thứ nhất lấy bối cảnh cảng container Blackwater trong đêm mưa. Dự án được tái triển khai độc lập bằng React 19, React Three Fiber, Three.js, Zustand và Vite; không nhúng nguyên tệp HTML đơn khối từ bản tham chiếu Saltline.

## Gameplay

- Chiến dịch một màn: xâm nhập cảng, vô hiệu hóa ba relay uplink.
- Súng bắn tỉa M40A5, ống ngắm quang học ×4, đạn băng 5 viên, dự trữ 25 viên và nạp đạn.
- Drone Gull tuần tra trên không và robot Hound tuần tra mặt đất.
- Mưa, sương mù, container, cần cẩu, đèn cảnh báo và vùng cầu cảng.
- Mục tiêu relay có thể bị vô hiệu hóa bằng phát bắn chính xác; hạ địch được cộng điểm.
- Chỉ số sinh tồn và mức độ đe dọa; bị Hound áp sát sẽ mất máu.
- Điều khiển desktop và bố cục cảm ứng cho điện thoại.

## Điều khiển

| Hành động | Desktop | Mobile |
|---|---|---|
| Di chuyển | WASD | Joystick trái |
| Ngắm | Chuột | Kéo vùng màn hình |
| Bắn | Click trái | FIRE |
| Ống ngắm | Q | ×4 |
| Nạp đạn | R | R |

## Cài đặt

Yêu cầu Node.js 20.19+ hoặc 22.12+.

```bash
npm install
npm run dev
```

Kiểm tra bản production:

```bash
npm run build
npm run preview
```

## Cấu trúc

```text
src/
├── App.jsx
├── main.jsx
├── style.css
├── store/
│   └── gameStore.js
├── ui/
│   └── HUD.jsx
└── game/
    ├── canvas/
    │   ├── GameCanvas.jsx
    │   └── GameScene.jsx
    ├── player/
    │   └── PlayerController.jsx
    ├── scene/
    │   └── Environment.jsx
    ├── objectives/
    │   └── Relay.jsx
    ├── enemies/
    │   ├── Gull.jsx
    │   └── Hound.jsx
    └── effects/
        └── Rain.jsx
```

## Kiến trúc

- `GameScene` điều phối camera FPS, input, raycasting và vòng lặp nhiệm vụ.
- `Environment` dựng cảng container và hệ thống chiếu sáng.
- `Relay` quản lý ba mục tiêu uplink có thể bị vô hiệu hóa.
- `Gull` và `Hound` là các thực thể địch độc lập với hành vi tuần tra/chase.
- `Rain` quản lý hiệu ứng thời tiết bằng buffer geometry.
- `gameStore` lưu tiến trình nhiệm vụ, đạn, sinh lực, cảnh báo và điểm.
- `HUD` hiển thị mục tiêu, đe dọa, sinh lực, đạn và điều khiển cảm ứng.

## Triển khai

GitHub Pages: https://ttg1109s.github.io/sniper_assassin/

Workflow build và deploy chạy tự động khi có commit trên nhánh `main`.

## Ghi chú

Đây là bản tái triển khai gameplay theo hướng sniper, không phải bản sao nguyên mã nguồn Saltline. Mô hình 3D hiện được tạo bằng procedural geometry; chưa sử dụng asset nhân vật/súng có độ chi tiết cao, animation chuyên sâu, âm thanh môi trường hoặc hệ thống lưu chiến dịch.
