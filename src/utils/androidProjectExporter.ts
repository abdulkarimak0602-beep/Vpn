import JSZip from 'jszip';
import { COUNTRY_GROUPS } from '../data/servers';

const SETTINGS_GRADLE_KTS = `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "KRConnect"
include(":app")
`;

const ROOT_BUILD_GRADLE_KTS = `plugins {
    id("com.android.application") version "8.7.3" apply false
    id("org.jetbrains.kotlin.android") version "2.0.21" apply false
    id("org.jetbrains.kotlin.plugin.compose") version "2.0.21" apply false
}
`;

const GRADLE_PROPERTIES = `org.gradle.jvmargs=-Xmx3072m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`;

const APP_BUILD_GRADLE_KTS = `plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.krconnect.vpn"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.krconnect.vpn"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
    }
}

dependencies {
    val composeBom = platform("androidx.compose:compose-bom:2024.10.01")
    implementation(composeBom)
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.8.6")
    implementation("androidx.activity:activity-compose:1.9.3")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.9.0")
    debugImplementation("androidx.compose.ui:ui-tooling")
}
`;

const ANDROID_MANIFEST_XML = `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE" />
    <uses-permission android:name="android.permission.FOREGROUND_SERVICE_SYSTEM_EXEMPTED" />
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:label="@string/app_name"
        android:supportsRtl="true"
        android:theme="@style/Theme.KRConnect">

        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:theme="@style/Theme.KRConnect">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

        <service
            android:name=".vpn.KRConnectVpnService"
            android:exported="false"
            android:foregroundServiceType="systemExempted"
            android:permission="android.permission.BIND_VPN_SERVICE">
            <intent-filter>
                <action android:name="android.net.VpnService" />
            </intent-filter>
        </service>
    </application>
</manifest>
`;

const STRINGS_XML = `<resources>
    <string name="app_name">KR Connect</string>
</resources>
`;

const THEMES_XML = `<resources>
    <style name="Theme.KRConnect" parent="android:Theme.Material.NoActionBar" />
</resources>
`;

const IC_LAUNCHER_XML = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`;

const IC_LAUNCHER_BACKGROUND_XML = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#131413"
        android:pathData="M0,0h108v108h-108z" />
</vector>
`;

const IC_LAUNCHER_FOREGROUND_XML = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="64"
    android:viewportHeight="64">
    <path
        android:pathData="M22.5,22V42"
        android:strokeWidth="4.4"
        android:strokeColor="#CCFF00"
        android:strokeLineCap="round" />
    <path
        android:pathData="M33.5,22L24.5,32L34.5,42"
        android:strokeWidth="4.4"
        android:strokeColor="#CCFF00"
        android:strokeLineCap="round"
        android:strokeLineJoin="round" />
    <path
        android:pathData="M41.5,25C44.3,27.9 45.4,32.1 44,36C42.6,39.9 39.2,42.6 35,43"
        android:strokeWidth="3.6"
        android:strokeColor="#CCFF00"
        android:strokeLineCap="round" />
    <path
        android:fillColor="#CCFF00"
        android:pathData="M39,22C39,20.6 40.1,19.5 41.5,19.5C42.9,19.5 44,20.6 44,22C44,23.4 42.9,24.5 41.5,24.5C40.1,24.5 39,23.4 39,22Z" />
</vector>
`;

const GRADLE_WRAPPER_PROPERTIES = `distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionUrl=https\\://services.gradle.org/distributions/gradle-8.9-bin.zip
networkTimeout=10000
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
`;

export const GITHUB_BUILD_APK_YML = `name: Build KR Connect APK

on:
  push:
    branches: [ main, master ]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Set up JDK 17
        uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '17'

      - name: Setup Android SDK
        uses: android-actions/setup-android@v3

      - name: Accept SDK licenses & install Android 35
        run: |
          yes | sdkmanager --licenses > /dev/null 2>&1 || true
          sdkmanager "platforms;android-35" "build-tools;35.0.0"

      - name: Setup Gradle
        uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.9'

      - name: Locate Android Project & Build APK
        id: build_apk
        run: |
          if [ -f "android/settings.gradle.kts" ]; then
            PROJECT_DIR="android"
          elif [ -f "KR-Connect-Android/settings.gradle.kts" ]; then
            PROJECT_DIR="KR-Connect-Android"
          elif [ -f "settings.gradle.kts" ]; then
            PROJECT_DIR="."
          else
            echo "Could not find settings.gradle.kts"
            exit 1
          fi
          echo "apk_path=$PROJECT_DIR/app/build/outputs/apk/debug/app-debug.apk" >> "$GITHUB_OUTPUT"
          cd "$PROJECT_DIR"
          gradle assembleDebug --no-daemon --stacktrace

      - name: Upload KR Connect APK
        uses: actions/upload-artifact@v4
        with:
          name: KR-Connect-APK
          path: \${{ steps.build_apk.outputs.apk_path }}
`;

const THEME_KT = `package com.krconnect.vpn.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val LimeAccent = Color(0xFFCCFF00)
val DarkBackground = Color(0xFF111211)
val DarkSurface = Color(0xFF1C1D1B)
val DarkBorder = Color(0xFF2B2D2A)
val LightBackground = Color(0xFFF5F6F4)
val LightSurface = Color(0xFFFFFFFF)
val LightBorder = Color(0xFFE3E5E1)

enum class ThemeMode {
    SYSTEM, LIGHT, DARK
}

private val DarkColors = darkColorScheme(
    primary = LimeAccent,
    onPrimary = Color(0xFF111211),
    background = DarkBackground,
    onBackground = Color(0xFFF4F5F3),
    surface = DarkSurface,
    onSurface = Color(0xFFF4F5F3),
    surfaceVariant = Color(0xFF262825),
    onSurfaceVariant = Color(0xFFA1A69F),
    outline = DarkBorder
)

private val LightColors = lightColorScheme(
    primary = LimeAccent,
    onPrimary = Color(0xFF111211),
    background = LightBackground,
    onBackground = Color(0xFF111211),
    surface = LightSurface,
    onSurface = Color(0xFF111211),
    surfaceVariant = Color(0xFFECEDE9),
    onSurfaceVariant = Color(0xFF5A5E58),
    outline = LightBorder
)

@Composable
fun KRConnectTheme(
    themeMode: ThemeMode = ThemeMode.SYSTEM,
    content: @Composable () -> Unit
) {
    val useDark = when (themeMode) {
        ThemeMode.SYSTEM -> isSystemInDarkTheme()
        ThemeMode.LIGHT -> false
        ThemeMode.DARK -> true
    }

    MaterialTheme(
        colorScheme = if (useDark) DarkColors else LightColors,
        content = content
    )
}
`;

const VPN_SERVICE_KT = `package com.krconnect.vpn.vpn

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

        // Note: Connect your WireGuard / OpenVPN / custom transport socket here and
        // protect() the upstream socket before reading/writing packets to vpnInterface.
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
`;

const MAIN_ACTIVITY_KT = `package com.krconnect.vpn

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
`;

function buildServerModelsKt(): string {
  const entries = COUNTRY_GROUPS.map((group) => {
    const servers = group.servers
      .map(
        (s) =>
          `            VpnServer("${s.id}", "${s.countryCode}", "${s.countryName}", "${s.name}", "${s.protocol}", ${s.pingMs}, "${s.publicIp}")`
      )
      .join(',\n');
    return `        CountryGroup(\n            code = "${group.code}",\n            name = "${group.name}",\n            servers = listOf(\n${servers}\n            )\n        )`;
  }).join(',\n');

  return `package com.krconnect.vpn.model

data class VpnServer(
    val id: String,
    val countryCode: String,
    val countryName: String,
    val name: String,
    val protocol: String,
    val pingMs: Int,
    val publicIp: String
)

data class CountryGroup(
    val code: String,
    val name: String,
    val servers: List<VpnServer>
)

object ServerCatalog {
    val countries: List<CountryGroup> = listOf(
${entries}
    )

    val defaultServer: VpnServer = countries
        .first { it.code == "BD" }
        .servers
        .first()
}
`;
}

const KRCONNECT_SCREEN_KT = `package com.krconnect.vpn.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.krconnect.vpn.model.ServerCatalog
import com.krconnect.vpn.model.VpnServer
import com.krconnect.vpn.ui.theme.LimeAccent
import com.krconnect.vpn.ui.theme.ThemeMode
import com.krconnect.vpn.vpn.TunnelState

enum class NavTab { HOME, LOCATIONS, SETTINGS }

@Composable
fun KRConnectScreen(
    tunnelState: TunnelState,
    selectedServer: VpnServer,
    adBlocking: Boolean,
    selectedDns: String,
    themeMode: ThemeMode,
    onToggleConnection: () -> Unit,
    onSelectServer: (VpnServer) -> Unit,
    onToggleAdBlocking: (Boolean) -> Unit,
    onSelectDns: (String) -> Unit,
    onThemeModeChange: (ThemeMode) -> Unit
) {
    var activeTab by remember { mutableStateOf(NavTab.HOME) }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        bottomBar = {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .padding(horizontal = 24.dp, vertical = 14.dp),
                contentAlignment = Alignment.Center
            ) {
                Surface(
                    shape = RoundedCornerShape(36.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    shadowElevation = 10.dp
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        BottomNavItem("Home", NavTab.HOME, activeTab == NavTab.HOME) {
                            activeTab = NavTab.HOME
                        }
                        BottomNavItem("Locations", NavTab.LOCATIONS, activeTab == NavTab.LOCATIONS) {
                            activeTab = NavTab.LOCATIONS
                        }
                        BottomNavItem("Settings", NavTab.SETTINGS, activeTab == NavTab.SETTINGS) {
                            activeTab = NavTab.SETTINGS
                        }
                    }
                }
            }
        }
    ) { padding ->
        Box(modifier = Modifier.padding(padding)) {
            when (activeTab) {
                NavTab.HOME -> HomeTab(
                    tunnelState = tunnelState,
                    selectedServer = selectedServer,
                    adBlocking = adBlocking,
                    selectedDns = selectedDns,
                    onToggleConnection = onToggleConnection,
                    onOpenLocations = { activeTab = NavTab.LOCATIONS },
                    onToggleAdBlocking = onToggleAdBlocking,
                    onSelectDns = onSelectDns
                )
                NavTab.LOCATIONS -> LocationsTab(
                    selectedServer = selectedServer,
                    tunnelState = tunnelState,
                    onSelectServer = {
                        onSelectServer(it)
                        activeTab = NavTab.HOME
                    }
                )
                NavTab.SETTINGS -> SettingsTab(
                    tunnelState = tunnelState,
                    selectedServer = selectedServer,
                    themeMode = themeMode,
                    onThemeModeChange = onThemeModeChange
                )
            }
        }
    }
}

@Composable
private fun BottomNavItem(
    label: String,
    tab: NavTab,
    selected: Boolean,
    onClick: () -> Unit
) {
    val iconColor = if (selected) Color(0xFF111211) else MaterialTheme.colorScheme.onSurfaceVariant
    Column(
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(width = 48.dp, height = 30.dp)
                .clip(RoundedCornerShape(15.dp))
                .background(if (selected) LimeAccent else Color.Transparent),
            contentAlignment = Alignment.Center
        ) {
            when (tab) {
                NavTab.HOME -> HomeVectorIcon(color = iconColor, size = 18.dp)
                NavTab.LOCATIONS -> GlobeVectorIcon(color = iconColor, size = 18.dp)
                NavTab.SETTINGS -> SettingsVectorIcon(color = iconColor, size = 18.dp)
            }
        }
        Spacer(Modifier.height(2.dp))
        Text(
            text = label,
            fontSize = 11.sp,
            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal,
            color = if (selected) LimeAccent else MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

@Composable
private fun HomeTab(
    tunnelState: TunnelState,
    selectedServer: VpnServer,
    adBlocking: Boolean,
    selectedDns: String,
    onToggleConnection: () -> Unit,
    onOpenLocations: () -> Unit,
    onToggleAdBlocking: (Boolean) -> Unit,
    onSelectDns: (String) -> Unit
) {
    val isConnected = tunnelState == TunnelState.CONNECTED
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Box(
                    modifier = Modifier.size(34.dp).clip(CircleShape).background(LimeAccent),
                    contentAlignment = Alignment.Center
                ) {
                    Text("KR", fontWeight = FontWeight.Bold, color = Color(0xFF111211), fontSize = 13.sp)
                }
                Text("KR Connect", fontSize = 20.sp, fontWeight = FontWeight.SemiBold)
            }
        }
        item {
            Surface(
                shape = RoundedCornerShape(24.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(28.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = if (isConnected) "Connected" else "Disconnected",
                        fontSize = 28.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (isConnected) LimeAccent else MaterialTheme.colorScheme.onSurface
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = if (isConnected) "Your traffic is protected." else "Tap to establish encrypted tunnel.",
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        fontSize = 14.sp
                    )
                    Spacer(Modifier.height(24.dp))
                    Surface(
                        onClick = onToggleConnection,
                        shape = CircleShape,
                        color = if (isConnected) LimeAccent else MaterialTheme.colorScheme.surfaceVariant,
                        modifier = Modifier.size(148.dp)
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            PowerVectorIcon(
                                color = if (isConnected) Color(0xFF111211) else MaterialTheme.colorScheme.onSurface,
                                size = 44.dp
                            )
                        }
                    }
                }
            }
        }
        item {
            Surface(
                onClick = onOpenLocations,
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(18.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column {
                        Text(selectedServer.countryName, fontSize = 17.sp, fontWeight = FontWeight.SemiBold)
                        Text(
                            "\${selectedServer.name} · \${selectedServer.protocol}",
                            fontSize = 13.sp,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    ChevronVectorIcon(color = MaterialTheme.colorScheme.onSurfaceVariant, down = false)
                }
            }
        }
        item {
            Text("VPN Controls", fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(8.dp))
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column {
                    Row(
                        modifier = Modifier.fillMaxWidth().padding(18.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column {
                            Text("Ad Blocking", fontSize = 16.sp, fontWeight = FontWeight.Medium)
                            Text(if (adBlocking) "Active" else "Off", fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Switch(checked = adBlocking, onCheckedChange = onToggleAdBlocking)
                    }
                    HorizontalDivider(color = MaterialTheme.colorScheme.outline)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { onSelectDns(if (selectedDns == "Automatic") "Cloudflare 1.1.1.1" else "Automatic") }
                            .padding(18.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column {
                            Text("DNS", fontSize = 16.sp, fontWeight = FontWeight.Medium)
                            Text(selectedDns, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        ChevronVectorIcon(color = MaterialTheme.colorScheme.onSurfaceVariant, down = false)
                    }
                }
            }
        }
    }
}

@Composable
private fun LocationsTab(
    selectedServer: VpnServer,
    tunnelState: TunnelState,
    onSelectServer: (VpnServer) -> Unit
) {
    var query by remember { mutableStateOf("") }
    var expandedCountry by remember { mutableStateOf<String?>(selectedServer.countryCode) }
    val filtered = remember(query) {
        if (query.isBlank()) ServerCatalog.countries
        else ServerCatalog.countries.filter { it.name.contains(query, ignoreCase = true) }
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("Locations", fontSize = 26.sp, fontWeight = FontWeight.Bold)
            Text(
                "\${ServerCatalog.countries.size} countries · \${ServerCatalog.countries.sumOf { it.servers.size }} servers",
                fontSize = 13.sp,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(Modifier.height(12.dp))
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                placeholder = { Text("Search countries") },
                leadingIcon = { SearchVectorIcon(color = MaterialTheme.colorScheme.onSurfaceVariant) },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            )
        }
        items(filtered, key = { it.code }) { group ->
            Surface(
                shape = RoundedCornerShape(18.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable {
                                expandedCountry = if (expandedCountry == group.code) null else group.code
                            }
                            .padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column {
                            Text(group.name, fontSize = 16.sp, fontWeight = FontWeight.Medium)
                            Text("\${group.servers.size} servers", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        ChevronVectorIcon(
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            down = expandedCountry == group.code
                        )
                    }
                    AnimatedVisibility(visible = expandedCountry == group.code) {
                        Column {
                            group.servers.forEach { server ->
                                val active = server.id == selectedServer.id && tunnelState == TunnelState.CONNECTED
                                HorizontalDivider(color = MaterialTheme.colorScheme.outline)
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .clickable { onSelectServer(server) }
                                        .padding(horizontal = 16.dp, vertical = 14.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Column {
                                        Text(server.name, fontWeight = FontWeight.Medium)
                                        Text(
                                            "\${server.protocol} · \${server.countryName}" + if (active) " · Connected" else "",
                                            fontSize = 12.sp,
                                            color = if (active) LimeAccent else MaterialTheme.colorScheme.onSurfaceVariant
                                        )
                                    }
                                    RadioButton(selected = server.id == selectedServer.id, onClick = { onSelectServer(server) })
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun SettingsTab(
    tunnelState: TunnelState,
    selectedServer: VpnServer,
    themeMode: ThemeMode,
    onThemeModeChange: (ThemeMode) -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Text("Settings", fontSize = 26.sp, fontWeight = FontWeight.Bold)
            Text("Connection, appearance and app information", fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        item {
            Text("Appearance", fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(8.dp))
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("Theme", fontSize = 16.sp, fontWeight = FontWeight.Medium)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                        ThemeMode.entries.forEach { mode ->
                            val selected = mode == themeMode
                            Button(
                                onClick = { onThemeModeChange(mode) },
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = if (selected) LimeAccent else MaterialTheme.colorScheme.surfaceVariant,
                                    contentColor = if (selected) Color(0xFF111211) else MaterialTheme.colorScheme.onSurface
                                ),
                                modifier = Modifier.weight(1f),
                                shape = RoundedCornerShape(14.dp)
                            ) {
                                Text(mode.name.lowercase().replaceFirstChar { it.uppercase() }, fontSize = 13.sp)
                            }
                        }
                    }
                }
            }
        }
        item {
            Text("Connection", fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(8.dp))
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Tunnel status", fontWeight = FontWeight.Medium)
                        Text(if (tunnelState == TunnelState.CONNECTED) "Connected" else "Disconnected", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                    HorizontalDivider(color = MaterialTheme.colorScheme.outline)
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Server", fontWeight = FontWeight.Medium)
                        Text("\${selectedServer.countryName} · \${selectedServer.name}", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }
        item {
            Text("About", fontSize = 14.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(8.dp))
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = MaterialTheme.colorScheme.surface,
                border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
            ) {
                Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("App", fontWeight = FontWeight.Medium)
                        Text("KR Connect", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                    HorizontalDivider(color = MaterialTheme.colorScheme.outline)
                    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text("Version", fontWeight = FontWeight.Medium)
                        Text("1.0.0", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }
    }
}

@Composable
private fun PowerVectorIcon(color: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val strokeWidth = this.size.minDimension * 0.1f
        drawArc(
            color = color,
            startAngle = -55f,
            sweepAngle = 290f,
            useCenter = false,
            topLeft = Offset(strokeWidth, strokeWidth),
            size = Size(this.size.width - strokeWidth * 2, this.size.height - strokeWidth * 2),
            style = Stroke(width = strokeWidth, cap = StrokeCap.Round)
        )
        drawLine(
            color = color,
            start = Offset(this.size.width / 2f, strokeWidth * 0.5f),
            end = Offset(this.size.width / 2f, this.size.height * 0.52f),
            strokeWidth = strokeWidth,
            cap = StrokeCap.Round
        )
    }
}

@Composable
private fun HomeVectorIcon(color: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val stroke = Stroke(width = w * 0.11f, cap = StrokeCap.Round, join = StrokeJoin.Round)
        val path = Path().apply {
            moveTo(w * 0.14f, h * 0.46f)
            lineTo(w * 0.50f, h * 0.15f)
            lineTo(w * 0.86f, h * 0.46f)
            lineTo(w * 0.86f, h * 0.86f)
            lineTo(w * 0.14f, h * 0.86f)
            close()
        }
        drawPath(path = path, color = color, style = stroke)
    }
}

@Composable
private fun GlobeVectorIcon(color: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val stroke = Stroke(width = w * 0.10f)
        drawCircle(color = color, radius = w * 0.38f, style = stroke)
        drawOval(
            color = color,
            topLeft = Offset(w * 0.32f, h * 0.12f),
            size = Size(w * 0.36f, h * 0.76f),
            style = stroke
        )
        drawLine(
            color = color,
            start = Offset(w * 0.12f, h * 0.5f),
            end = Offset(w * 0.88f, h * 0.5f),
            strokeWidth = w * 0.10f
        )
    }
}

@Composable
private fun SettingsVectorIcon(color: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val stroke = Stroke(width = w * 0.11f, cap = StrokeCap.Round)
        drawCircle(color = color, radius = w * 0.18f, style = stroke)
        drawRoundRect(
            color = color,
            topLeft = Offset(w * 0.16f, h * 0.16f),
            size = Size(w * 0.68f, h * 0.68f),
            cornerRadius = CornerRadius(w * 0.2f, w * 0.2f),
            style = stroke
        )
    }
}

@Composable
private fun SearchVectorIcon(color: Color) {
    Canvas(modifier = Modifier.size(18.dp)) {
        val w = this.size.width
        val stroke = w * 0.12f
        drawCircle(
            color = color,
            radius = w * 0.30f,
            center = Offset(w * 0.42f, w * 0.42f),
            style = Stroke(width = stroke)
        )
        drawLine(
            color = color,
            start = Offset(w * 0.64f, w * 0.64f),
            end = Offset(w * 0.88f, w * 0.88f),
            strokeWidth = stroke,
            cap = StrokeCap.Round
        )
    }
}

@Composable
private fun ChevronVectorIcon(color: Color, down: Boolean) {
    Canvas(modifier = Modifier.size(18.dp)) {
        val w = this.size.width
        val h = this.size.height
        val stroke = Stroke(width = w * 0.12f, cap = StrokeCap.Round, join = StrokeJoin.Round)
        val path = Path().apply {
            if (down) {
                moveTo(w * 0.25f, h * 0.38f)
                lineTo(w * 0.50f, h * 0.64f)
                lineTo(w * 0.75f, h * 0.38f)
            } else {
                moveTo(w * 0.38f, h * 0.25f)
                lineTo(w * 0.64f, h * 0.50f)
                lineTo(w * 0.38f, h * 0.75f)
            }
        }
        drawPath(path = path, color = color, style = stroke)
    }
}
`;

const README_MD = [
  '# KR Connect — Android Studio Project (Kotlin + Jetpack Compose)',
  '',
  'This archive contains the complete native Android Studio project for **KR Connect** (`com.krconnect.vpn`), including:',
  '- Material 3 Jetpack Compose UI matching the dark-first electric-lime design (`KRConnectScreen.kt`)',
  '- Native `android.net.VpnService` foreground service scaffolding (`KRConnectVpnService.kt`)',
  '- All 17 countries and 36 servers (`ServerModels.kt`)',
  '- System / Light / Dark theme support (`Theme.kt`)',
  '',
  '## How to Build the APK',
  '',
  '### Option 1: Build in the Cloud via GitHub Actions (No PC Required)',
  '1. Create a new GitHub repository and upload the contents of this folder.',
  '2. Open the **Actions** tab and run **Build KR Connect APK**.',
  '3. Download the generated **KR-Connect-APK** (`app-debug.apk`) artifact directly to your Android phone and install it.',
  '',
  '### Option 2: Build Locally in Android Studio',
  '1. Extract this ZIP folder and open it in **Android Studio** (Ladybug or newer).',
  '2. Wait for Gradle sync to finish (Android SDK 35 + JDK 17).',
  '3. Go to **Build > Build Bundle(s) / APK(s) > Build APK(s)**.',
  '4. Copy `app/build/outputs/apk/debug/app-debug.apk` to your Android phone and install it.',
  '',
  '> **Production Note:** `KRConnectVpnService.kt` sets up the Android `VpnService` interface, DNS, and split-tunnelling exclusions. Plug in your WireGuard (`wg-android`) or OpenVPN transport backend inside `establishTunnel()` to route real packet traffic to your VPN servers.',
].join('\n');

export async function downloadAndroidStudioProjectZip(): Promise<void> {
  const zip = new JSZip();

  zip.file('README.md', README_MD);
  zip.file('settings.gradle.kts', SETTINGS_GRADLE_KTS);
  zip.file('build.gradle.kts', ROOT_BUILD_GRADLE_KTS);
  zip.file('gradle.properties', GRADLE_PROPERTIES);
  zip.file('gradle/wrapper/gradle-wrapper.properties', GRADLE_WRAPPER_PROPERTIES);
  zip.file('.github/workflows/build-apk.yml', GITHUB_BUILD_APK_YML);

  const app = zip.folder('app');
  if (!app) return;
  app.file('build.gradle.kts', APP_BUILD_GRADLE_KTS);
  app.file('proguard-rules.pro', '# Keep KR Connect VPN classes\n');

  const main = app.folder('src/main');
  if (!main) return;
  main.file('AndroidManifest.xml', ANDROID_MANIFEST_XML);
  main.file('res/values/strings.xml', STRINGS_XML);
  main.file('res/values/themes.xml', THEMES_XML);
  main.file('res/mipmap-anydpi-v26/ic_launcher.xml', IC_LAUNCHER_XML);
  main.file('res/mipmap-anydpi-v26/ic_launcher_round.xml', IC_LAUNCHER_XML);
  main.file('res/drawable/ic_launcher_background.xml', IC_LAUNCHER_BACKGROUND_XML);
  main.file('res/drawable/ic_launcher_foreground.xml', IC_LAUNCHER_FOREGROUND_XML);

  const javaBase = main.folder('java/com/krconnect/vpn');
  if (!javaBase) return;
  javaBase.file('MainActivity.kt', MAIN_ACTIVITY_KT);
  javaBase.file('model/ServerModels.kt', buildServerModelsKt());
  javaBase.file('vpn/KRConnectVpnService.kt', VPN_SERVICE_KT);
  javaBase.file('ui/theme/Theme.kt', THEME_KT);
  javaBase.file('ui/KRConnectScreen.kt', KRCONNECT_SCREEN_KT);

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'KR-Connect-Android.zip';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
