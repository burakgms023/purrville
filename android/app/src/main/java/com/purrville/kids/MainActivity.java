package com.purrville.kids;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // honour the viewport width index.html sets on tablets, so the game scales up to fill the screen
        bridge.getWebView().getSettings().setUseWideViewPort(true);
        bridge.getWebView().getSettings().setLoadWithOverviewMode(true);
    }
}
