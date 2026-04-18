package com.example.demo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Influencer;
import com.example.demo.InfluencerService;

@RestController
@RequestMapping("/influencer")
@CrossOrigin(origins = "*")
public class InfluencerController {

    @Autowired
    private InfluencerService service;

    @GetMapping("/{id}")
    public Influencer getInfluencer(@PathVariable Long id) {
        return service.getInfluencer(id);
    }
}