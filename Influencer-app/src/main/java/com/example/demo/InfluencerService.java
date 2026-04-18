package com.example.demo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.Influencer;
import com.example.demo.InfluencerRepository;

@Service
public class InfluencerService {

    @Autowired
    private InfluencerRepository repo;

    public Influencer getInfluencer(Long id) {
        return repo.findById(id).orElse(null);
    }
}