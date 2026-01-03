package com.kiticonnect.app;

import android.os.Bundle;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import java.util.ArrayList;

public class CartActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_cart);

        String movieTitle = getIntent().getStringExtra("movieTitle");
        ArrayList<String> seats = getIntent().getStringArrayListExtra("seats");
        int price = getIntent().getIntExtra("price", 12);

        TextView title = findViewById(R.id.cart_movie_title);
        title.setText(movieTitle != null ? movieTitle : "-" );

        LinearLayout list = findViewById(R.id.cart_seat_list);
        int total = 0;
        if (seats != null) {
            for (String s : seats) {
                TextView t = new TextView(this);
                t.setText(s + " — $" + price);
                t.setTextSize(16);
                list.addView(t);
                total += price;
            }
        }

        TextView totalTv = findViewById(R.id.cart_total);
        totalTv.setText("Total: $" + total);
    }
}
