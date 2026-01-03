package com.kiticonnect.app;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import androidx.appcompat.app.AppCompatActivity;

public class HomeActivity extends AppCompatActivity {

    private static final Movie[] MOVIES = new Movie[] {
        new Movie(1, "Cosmic Journey", "7:00 PM", 12),
        new Movie(2, "Mystery Island", "8:30 PM", 10),
        new Movie(3, "Love in Paris", "6:00 PM", 11),
        new Movie(4, "The Last Stand", "9:00 PM", 13),
        new Movie(5, "Comedy Night", "7:30 PM", 9),
        new Movie(6, "Horror House", "10:00 PM", 12),
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_home);

        LinearLayout list = findViewById(R.id.movie_list);

        for (final Movie m : MOVIES) {
            Button b = new Button(this);
            b.setText(m.title + " — " + m.showtime);
            b.setAllCaps(false);
            b.setBackgroundColor(getResources().getColor(R.color.periwinkle));
            b.setTextColor(getResources().getColor(R.color.charcoal));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            );
            lp.setMargins(0, 8, 0, 8);
            b.setLayoutParams(lp);
            b.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    Intent i = new Intent(HomeActivity.this, SeatsActivity.class);
                    i.putExtra("movieId", m.id);
                    i.putExtra("movieTitle", m.title);
                    i.putExtra("price", m.price);
                    startActivity(i);
                }
            });
            list.addView(b);
        }

        findViewById(R.id.btn_search).setOnClickListener(v -> startActivity(new Intent(this, SearchActivity.class)));
        findViewById(R.id.btn_cart).setOnClickListener(v -> startActivity(new Intent(this, CartActivity.class)));
        findViewById(R.id.btn_profile).setOnClickListener(v -> startActivity(new Intent(this, ProfileActivity.class)));
    }

    static class Movie {
        int id;
        String title;
        String showtime;
        int price;
        Movie(int id, String title, String showtime, int price) {
            this.id = id; this.title = title; this.showtime = showtime; this.price = price;
        }
    }
}
