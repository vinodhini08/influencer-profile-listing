package com.example.demo;
import jakarta.persistence.*;

@Entity
public class Influencer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getBio() {
		return bio;
	}
	public void setBio(String bio) {
		this.bio = bio;
	}
	public String getCategory() {
		return category;
	}
	public void setCategory(String category) {
		this.category = category;
	}
	public int getFollowers() {
		return followers;
	}
	public void setFollowers(int followers) {
		this.followers = followers;
	}
	public double getEngagement() {
		return engagement;
	}
	public void setEngagement(double engagement) {
		this.engagement = engagement;
	}
	public String getSocialLinks() {
		return socialLinks;
	}
	public void setSocialLinks(String socialLinks) {
		this.socialLinks = socialLinks;
	}
	private String name;
    private String bio;
    private String category;
    private int followers;
    private double engagement;
    private String socialLinks;

}