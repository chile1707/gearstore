package com.example.gearstore.controller;

import com.example.gearstore.model.Cart;
import com.example.gearstore.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartRepository cartRepository;

    // Lấy tất cả cart
    @GetMapping
    public List<Cart> getAllCarts() {
        return cartRepository.findAll();
    }

    // Thêm vào giỏ hàng
    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        return cartRepository.save(cart);
    }
}
