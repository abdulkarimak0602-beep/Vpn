package com.krconnect.vpn.ui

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
                            "${selectedServer.name} · ${selectedServer.protocol}",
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
                "${ServerCatalog.countries.size} countries · ${ServerCatalog.countries.sumOf { it.servers.size }} servers",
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
                            Text("${group.servers.size} servers", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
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
                                            "${server.protocol} · ${server.countryName}" + if (active) " · Connected" else "",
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
                        Text("${selectedServer.countryName} · ${selectedServer.name}", color = MaterialTheme.colorScheme.onSurfaceVariant)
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
