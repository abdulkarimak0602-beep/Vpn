package com.krconnect.vpn

import android.app.Activity
import android.content.Intent
import android.net.VpnService
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import com.krconnect.vpn.model.ServerCatalog
import com.krconnect.vpn.model.VpnServer
import com.krconnect.vpn.ui.KRConnectScreen
import com.krconnect.vpn.ui.theme.KRConnectTheme
import com.krconnect.vpn.ui.theme.ThemeMode
import com.krconnect.vpn.vpn.KRConnectVpnService
import com.krconnect.vpn.vpn.TunnelState

class MainActivity : ComponentActivity() {

    private var pendingServer: VpnServer? = null
    private var pendingDns: String = "1.1.1.1"

    private val vpnConsentLauncher = registerForActivityResult(
        ActivityResultContracts.StartActivityForResult()
    ) { result ->
        if (result.resultCode == Activity.RESULT_OK) {
            pendingServer?.let { startVpnService(it, pendingDns) }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            var themeMode by remember { mutableStateOf(ThemeMode.SYSTEM) }
            var selectedServer by remember { mutableStateOf(ServerCatalog.defaultServer) }
            var adBlocking by remember { mutableStateOf(false) }
            var selectedDns by remember { mutableStateOf("Automatic") }
            val tunnelState by KRConnectVpnService.tunnelState.collectAsState()

            KRConnectTheme(themeMode = themeMode) {
                KRConnectScreen(
                    tunnelState = tunnelState,
                    selectedServer = selectedServer,
                    adBlocking = adBlocking,
                    selectedDns = selectedDns,
                    themeMode = themeMode,
                    onToggleConnection = {
                        if (tunnelState == TunnelState.CONNECTED) {
                            stopVpnService()
                        } else {
                            requestVpnAndConnect(selectedServer, "1.1.1.1")
                        }
                    },
                    onSelectServer = { server ->
                        selectedServer = server
                        requestVpnAndConnect(server, "1.1.1.1")
                    },
                    onToggleAdBlocking = { adBlocking = it },
                    onSelectDns = { selectedDns = it },
                    onThemeModeChange = { themeMode = it }
                )
            }
        }
    }

    private fun requestVpnAndConnect(server: VpnServer, dns: String) {
        val intent = VpnService.prepare(this)
        if (intent != null) {
            pendingServer = server
            pendingDns = dns
            vpnConsentLauncher.launch(intent)
        } else {
            startVpnService(server, dns)
        }
    }

    private fun startVpnService(server: VpnServer, dns: String) {
        val serviceIntent = Intent(this, KRConnectVpnService::class.java).apply {
            action = KRConnectVpnService.ACTION_CONNECT
            putExtra(KRConnectVpnService.EXTRA_SERVER_NAME, server.countryName)
            putExtra(KRConnectVpnService.EXTRA_DNS, dns)
        }
        startForegroundService(serviceIntent)
    }

    private fun stopVpnService() {
        val serviceIntent = Intent(this, KRConnectVpnService::class.java).apply {
            action = KRConnectVpnService.ACTION_DISCONNECT
        }
        startService(serviceIntent)
    }
}
