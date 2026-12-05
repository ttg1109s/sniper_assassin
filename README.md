# Sniper Assassin 3D

Game bắn tỉa 3D góc nhìn thứ nhất, xây dựng bằng **React 19**, **React Three Fiber 9**, **Three.js** và **Vite**. React quản lý giao diện và trạng thái ứng dụng; React Three Fiber dựng thế giới 3D bằng component; Zustand lưu trạng thái gameplay.

## Yêu cầu

- Node.js 20.19+ hoặc 22.12+
- npm

## Cài đặt và chạy

```bash
npm install
npm run dev
```

Mở URL local do Vite hiển thị trong terminal.

## Triển khai GitHub Pages

Repository được cấu hình tự động triển khai lên GitHub Pages khi có commit mới trên nhánh `main` hoặc chạy workflow thủ công. Địa chỉ dự kiến của website:

https://ttg1109s.github.io/sniper_assassin/

Trong lần triển khai đầu tiên, GitHub Pages cần được bật với nguồn **GitHub Actions** trong Settings → Pages nếu workflow chưa thể tự bật Pages bằng quyền `GITHUB_TOKEN`. Theo dõi trạng thái tại tab Actions, workflow **Deploy to GitHub Pages**.

## Kiểm tra bản production

```bash
npm run build
npm run preview
```

## Điều khiển

- **W / A / S / D**: di chuyển
- **Chuột**: xoay camera và ngắm
- **Nhấp chuột trái**: khóa chuột để bắt đầu; khi đã khóa thì nhấp để bắn
- **Q**: bật/tắt ống ngắm
- **ESC**: nhả chuột

## Cấu trúc dự án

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
    └── targets/
        └── Target.jsx
```

## Kiến trúc

- **App.jsx**: ghép màn hình game, canvas 3D và HUD.
- **game/canvas**: cấu hình React Three Fiber Canvas và lắp ráp scene.
- **game/scene**: ánh sáng, mặt đất và môi trường đô thị.
- **game/player**: camera FPS, Pointer Lock, bàn phím và di chuyển.
- **game/targets**: các mục tiêu 3D và chuyển động tuần tra.
- **store**: trạng thái điểm số, mục tiêu, ống ngắm, pointer lock và hoàn thành nhiệm vụ bằng Zustand.
- **ui**: HUD React phản ánh trạng thái game.

## Gameplay được giữ lại

- Môi trường đô thị 3D, ánh sáng và bóng đổ.
- Góc nhìn FPS, Pointer Lock, WASD và giới hạn góc nhìn dọc.
- Ống ngắm zoom bằng phím Q.
- Năm mục tiêu huấn luyện chuyển động nhẹ.
- Bắn bằng raycasting vào phần thân/đầu mục tiêu.
- Mỗi mục tiêu cộng 100 điểm; HUD hiển thị điểm và số mục tiêu còn lại.
- Hoàn thành nhiệm vụ khi loại bỏ đủ năm mục tiêu và có thể chơi lại.

## Quy tắc hiệu năng

Không dùng React state để cập nhật vị trí 3D ở mỗi frame. Chuyển động camera và mục tiêu chạy trong `useFrame`; Zustand chỉ quản lý trạng thái gameplay cần phản ánh lên giao diện. React Three Fiber tự quản lý render loop và đồng bộ scene Three.js.

## Giới hạn hiện tại

Đây vẫn là prototype. Mục tiêu được dựng bằng hình học cơ bản; chưa có model súng/nhân vật chi tiết, hoạt ảnh, âm thanh, vật lý đạn, AI phát hiện người chơi, nhiều bản đồ hoặc lưu tiến trình.
