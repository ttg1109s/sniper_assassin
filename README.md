# Saltline — Port Authority Breach Unit

Bản tái triển khai độc lập trải nghiệm FPS Saltline theo kiến trúc React + React Three Fiber + Three.js + Zustand. Mục tiêu là giữ đúng nhịp chơi, nhiệm vụ, không gian cảng, kẻ địch và giao diện của bản tham chiếu, đồng thời chia mã thành các mô-đun có thể bảo trì. Không nhúng nguyên file HTML 1,4 MB từ repository tham chiếu.

## Trải nghiệm

- FPS một màn tại cảng container Saltline Terminal lúc 05:42.
- Nhiệm vụ theo trình tự: cắt ba uplink relay, sau đó chạy tới thuyền ở bến ngoài để thoát.
- Súng trường góc nhìn thứ nhất, ngắm qua đầu ruồi/ADS, băng đạn 30 viên, dự trữ 120 viên và nạp đạn.
- Gull drone tuần tra trên không và Hound robot tuần tra mặt đất.
- Di chuyển WASD, ngắm chuột, bắn chuột trái, ADS chuột phải, nạp đạn R, cắt relay bằng cách giữ E, nhảy Space, chạy Shift, cúi C, tạm dừng Esc.
- Điều khiển cảm ứng: joystick, kéo để nhìn, bắn, ngắm, nạp đạn, nhảy và giữ nút CUT khi đứng cạnh relay.
- Cảng được dựng bằng hình học thủ tục: container có gân, cần cẩu, đèn pha, vũng nước, hàng rào bến và tàu tuần tra.

## Chạy local

Yêu cầu Node.js 20.19+ hoặc 22.12+.

\`\`\`bash
npm install
npm run dev
\`\`\`

Build production:

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Cấu trúc mã nguồn

\`\`\`text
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
    │   ├── PlayerController.jsx
    │   └── WeaponView.jsx
    ├── scene/
    │   └── Environment.jsx
    ├── objectives/
    │   └── Relay.jsx
    ├── enemies/
    │   ├── Gull.jsx
    │   └── Hound.jsx
    └── effects/
        └── Rain.jsx
\`\`\`

## Trạng thái tái triển khai

Đây là bản viết lại độc lập, không phải bản sao từng dòng mã nguồn. Hình học, vật liệu, hiệu ứng và logic được dựng lại trong các mô-đun React/Three.js. Mục tiêu hiện tại là khôi phục vòng chơi và bố cục trải nghiệm; độ tương đồng hình ảnh, âm thanh tổng hợp, animation chiến đấu, AI địch và tối ưu thiết bị vẫn cần tiếp tục tinh chỉnh và kiểm thử trên trình duyệt thực tế.

## Tham chiếu

- Repository mirror: https://github.com/realcodebear/saltline-fable-5.2
- Demo tham chiếu: https://realcodebear.github.io/saltline-fable-5.2/
- Bản triển khai: https://ttg1109s.github.io/sniper_assassin/
