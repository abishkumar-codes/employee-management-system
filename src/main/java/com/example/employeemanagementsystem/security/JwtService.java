package com.example.employeemanagementsystem.security;

import java.util.Date;
import io.jsonwebtoken.Claims;
import java.util.function.Function;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import javax.crypto.SecretKey;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    private static final String SECRET_KEY =
            "mySecretKeyForJwtAuthenticationProject2026";
    
    private SecretKey getSignInKey() {
    	return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }
  

public String generateToken(String username, String role) {

    return Jwts.builder()
            .subject(username)
            .claim("role", role)
            .issuedAt(new Date())
            .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))
            .signWith(getSignInKey(), SignatureAlgorithm.HS256)
            .compact();
}

    
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public <T> T extractClaim(String token,
                              Function<Claims, T> claimsResolver) {

        final Claims claims = extractAllClaims(token);

        return claimsResolver.apply(claims);
    }
    
    private Claims extractAllClaims(String token) {
    	
    	return Jwts.parser()
    			.verifyWith(getSignInKey())
    			.build()
    			.parseSignedClaims(token)
    			.getPayload();
    }
    
    public Date extractExpiration(String token) {
    	return extractClaim(token, Claims::getExpiration);
    }
    
    private boolean isTokenExpired(String token) {
    	return extractExpiration(token).before(new Date());
    }
    
    public boolean isTokenValid(String token, UserDetails userDetails) {
    	final String username = extractUsername(token);
    	
    	return username.equals(userDetails.getUsername())
    			&& !isTokenExpired(token);
    }

}