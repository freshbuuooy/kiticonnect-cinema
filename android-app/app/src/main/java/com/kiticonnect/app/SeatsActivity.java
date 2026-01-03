package com.kiticonnect.app;

import android.content.Intent;
import android.graphics.PorterDuff;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.GridLayout;
import android.widget.TextView;
import androidx.appcompat.app.AppCompatActivity;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

public class SeatsActivity extends AppCompatActivity {

    private Set<String> unavailable = new HashSet<>(Arrays.asList("B3","B4","C5","D2","D6","E4","E5","F3"));
    private ArrayList<String> selected = new ArrayList<>();
    private int pricePerSeat = 12;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_seats);

        Intent intent = getIntent();
        String movieTitle = intent.getStringExtra("movieTitle");
        pricePerSeat = intent.getIntExtra("price", 12);

        TextView title = findViewById(R.id.movie_title);
        title.setText(movieTitle);

        GridLayout grid = findViewById(R.id.grid_seats);
        String[] rows = new String[]{"A","B","C","D","E","F","G","H"};
        int cols = 8;

        for (int r=0; r<rows.length; r++) {
            for (int c=1; c<=cols; c++) {
                final String id = rows[r] + c;
                Button seat = new Button(this);
                seat.setText(String.valueOf(c));
                GridLayout.LayoutParams lp = new GridLayout.LayoutParams();
                lp.width = getResources().getDimensionPixelSize(R.dimen.seat_size);
                lp.height = getResources().getDimensionPixelSize(R.dimen.seat_size);
                lp.setMargins(6,6,6,6);
                seat.setLayoutParams(lp);
                seat.setTextSize(12);
                seat.setAllCaps(false);

                if (unavailable.contains(id)) {
                    seat.getBackground().setColorFilter(getResources().getColor(R.color.seat_unavailable), PorterDuff.Mode.SRC_ATOP);
                    seat.setEnabled(false);
                } else {
                    seat.getBackground().setColorFilter(getResources().getColor(R.color.seat_available), PorterDuff.Mode.SRC_ATOP);
                    seat.setOnClickListener(new View.OnClickListener() {
                        @Override
                        public void onClick(View v) {
                            if (selected.contains(id)) {
                                selected.remove(id);
                                v.getBackground().setColorFilter(getResources().getColor(R.color.seat_available), PorterDuff.Mode.SRC_ATOP);
                            } else {
                                selected.add(id);
                                v.getBackground().setColorFilter(getResources().getColor(R.color.teal_dark), PorterDuff.Mode.SRC_ATOP);
                            }
                            updateSummary();
                        }
                    });
                }

                grid.addView(seat);
            }
        }

        findViewById(R.id.btn_back).setOnClickListener(v -> finish());
        findViewById(R.id.btn_book).setOnClickListener(v -> {
            if (selected.isEmpty()) return;
            Intent i = new Intent(SeatsActivity.this, CartActivity.class);
            i.putStringArrayListExtra("seats", selected);
            i.putExtra("movieTitle", movieTitle);
            i.putExtra("price", pricePerSeat);
            startActivity(i);
        });

        updateSummary();
    }

    private void updateSummary() {
        TextView tv = findViewById(R.id.summary_text);
        if (selected.isEmpty()) {
            tv.setText("No seats selected");
        } else {
            tv.setText("Selected: " + String.join(", ", selected) + "  Total: $" + (selected.size()*pricePerSeat));
        }
    }
}
