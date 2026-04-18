package com.example.demo;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Influencer;

public interface InfluencerRepository extends JpaRepository<Influencer, Long> {
}