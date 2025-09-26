USE gearstore;

-- Xóa dữ liệu cũ
DELETE FROM products;

-- Thêm dữ liệu mẫu (ảnh online)
INSERT INTO products (id, name, price, stock, image_url, category) VALUES
(1, 'Laptop Gaming Asus ROG Strix', 32000000, 10, 'https://dlcdnwebimgs.asus.com/gain/3F9E77D6-8FA4-40B1-8A11-72B6D7F8E0D0', 'Laptop'),
(2, 'Chuột Logitech G502 Hero', 1200000, 25, 'https://resource.logitechg.com/content/dam/gaming/en/products/g502-hero/g502-hero-gallery-1.png', 'Chuột'),
(3, 'Bàn phím Keychron K2 V2', 2200000, 15, 'https://keychron.com/cdn/shop/products/keychron-k2-hot-swappable-wireless-mechanical-keyboard-1_1800x1800.jpg', 'Bàn phím'),
(4, 'Tai nghe HyperX Cloud II', 1900000, 20, 'https://hyperx.com/cdn/shop/products/hyperx-cloud-ii-gaming-headset-red-3.png', 'Tai nghe'),
(5, 'Màn hình Samsung Odyssey G5 32"', 8500000, 8, 'https://images.samsung.com/is/image/samsung/p6pim/levant/ls32ag550emxzn/gallery/levant-odyssey-g5-ls32ag550emxzn-530307199?$650_519_PNG$', 'Màn hình');
