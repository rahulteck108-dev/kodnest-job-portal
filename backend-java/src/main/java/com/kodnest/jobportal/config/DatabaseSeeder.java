package com.kodnest.jobportal.config;

import com.kodnest.jobportal.entity.Job;
import com.kodnest.jobportal.repository.JobRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Configuration
public class DatabaseSeeder {

    @Bean
    CommandLineRunner initDatabase(JobRepository jobRepository) {
        return args -> {
            jobRepository.deleteAll(); // Wipe old jobs to ensure new ones are seeded
            
            List<Job> jobs = new ArrayList<>();
            String[] titles = {"Software Engineer", "Frontend Developer", "Backend Developer", "Full Stack Engineer", "Data Analyst", "DevOps Engineer", "Product Manager", "UI/UX Designer", "QA Tester", "Systems Administrator", "Marketing Executive", "Digital Marketing Specialist", "SEO Analyst", "Content Writer", "Social Media Manager", "HR Manager", "Sales Associate", "Business Development Executive"};
            String[] companies = {"MLC", "Google", "Microsoft", "Amazon", "IBM", "Accenture", "Cognizant", "TCS", "Infosys", "Wipro", "Capgemini", "Deloitte", "Reliance Jio", "Tata Motors", "L&T Infotech", "Zomato", "Swiggy", "Paytm", "Ola"};
            String[] locations = {"Bangalore, India", "Hyderabad, India", "Pune, India", "Chennai, India", "Mumbai, India", "Gurgaon, India", "Noida, India", "Remote (India)", "Delhi, India", "Kolkata, India", "Ahmedabad, India"};
            String[] types = {"Full-Time", "Contract", "Internship"};
            String[] experiences = {"Fresher", "1-3 Years", "3-5 Years", "5+ Years"};

            Random random = new Random();

            for (int i = 1; i <= 100; i++) {
                String title = titles[random.nextInt(titles.length)];
                String company = companies[random.nextInt(companies.length)];
                String location = locations[random.nextInt(locations.length)];
                String type = types[random.nextInt(types.length)];
                String experience = experiences[random.nextInt(experiences.length)];
                
                jobs.add(new Job(title, company, location, type, experience));
            }

            jobRepository.saveAll(jobs);
            System.out.println("Seeded database with 100 new distinct static jobs!");
        };
    }
}
