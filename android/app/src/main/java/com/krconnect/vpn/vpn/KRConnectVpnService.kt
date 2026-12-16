package com.krconnect.vpn.vpn

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Intent
import android.net.VpnService
import android.os.Build
import android.os.ParcelFileDescriptor
import com.krconnect.vpn.MainActivity
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

enum class TunnelState {
    DISCONNECTED, CONNECTING, CONNECTED
}

class KRConnectVpnService : VpnService() {

    private var vpnInterface: ParcelFileDescriptor? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            ACTION_DISCONNECT -> {
                stopTunnel()
                stopSelf()
                return START_NOT_STICKY
            }
            ACTION_CONNECT -> {
                val serverName = intent.getStringExtra(EXTRA_SERVER_NAME) ?: "Bangladesh"
                val dnsServer = intent.getStringExtra(EXTRA_DNS) ?: "1.1.1.1"
                val bypassedPackages = intent.getStringArrayListExtra(EXTRA_BYPASS_PACKAGES).orEmpty()
                startForeground(NOTIFICATION_ID, buildNotification(serverName))
                establishTunnel(dnsServer, bypassedPackages)
            }
        }
        return START_STICKY
    }

    private fun establishTunnel(dnsAddress: String, bypassedPackages: List<String>) {
        _tunnelState.value = TunnelState.CONNECTING
        val builder = Builder()
            .setSession("KR Connect")
            .addAddress("10.8.0.2", 24)
            .addRoute("0.0.0.0", 0)
            .addDnsServer(dnsAddress)
            .setMtu(1420)

        bypassedPackages.forEach { pkg ->
            runCatching { builder.addDisallowedApplication(pkg) }
        }

        vpnInterface?.close()
        vpnInterface = builder.establish()
        _tunnelState.value = if (vpnInterface != null) TunnelState.CONNECTED else TunnelState.DISCONNECTED
    }

    private fun stopTunnel() {
        vpnInterface?.close()
        vpnInterface = null
        _tunnelState.value = TunnelState.DISCONNECTED
        stopForeground(STOP_FOREGROUND_REMOVE)
    }

    private fun buildNotification(serverName: String): Notification {
        val manager = getSystemService(NotificationManager::class.java)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                CHANNEL_ID,
                "KR Connect Tunnel",
                NotificationManager.IMPORTANCE_LOW
            )
            manager.createNotificationChannel(channel)
        }
        val openIntent = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE
        )
        return Notification.Builder(this, CHANNEL_ID)
            .setContentTitle("KR Connect Active")
            .setContentText("Connected to $serverName · Traffic protected")
            .setSmallIcon(android.R.drawable.ic_lock_lock)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .build()
    }

    override fun onDestroy() {
        stopTunnel()
        super.onDestroy()
    }

    companion object {
        const val ACTION_CONNECT = "com.krconnect.vpn.CONNECT"
        const val ACTION_DISCONNECT = "com.krconnect.vpn.DISCONNECT"
        const val EXTRA_SERVER_NAME = "server_name"
        const val EXTRA_DNS = "dns"
        const val EXTRA_BYPASS_PACKAGES = "bypass_packages"
        private const val CHANNEL_ID = "kr_connect_tunnel"
        private const val NOTIFICATION_ID = 1001

        private val _tunnelState = MutableStateFlow(TunnelState.DISCONNECTED)
        val tunnelState: StateFlow<TunnelState> = _tunnelState
    }
}
