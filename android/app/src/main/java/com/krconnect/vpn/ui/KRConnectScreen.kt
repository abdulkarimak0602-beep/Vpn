package com.krconnect.vpn.ui

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowRight
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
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
                        BottomNavItem("Home", Icons.Rounded.Home, activeTab == NavTab.HOME) {
                            activeTab = NavTab.HOME
                        }
                        BottomNavItem("Locations", Icons.Rounded.Language, activeTab == NavTab.LOCATIONS) {
                            activeTab = NavTab.LOCATIONS
                        }
                        BottomNavItem("Settings", Icons.Rounded.Settings, activeTab == NavTab.SETTINGS) {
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
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    selected: Boolean,
    onClick: () -> Unit
) {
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
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = if (selected) Color(0xFF111211) else MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.size(20.dp)
            )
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
                            Icon(
                                imageVector = Icons.Rounded.PowerSettingsNew,
                                contentDescription = "Toggle VPN",
                                tint = if (isConnected) Color(0xFF111211) else MaterialTheme.colorScheme.onSurface,
                                modifier = Modifier.size(46.dp)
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
                    Icon(Icons.AutoMirrored.Rounded.KeyboardArrowRight, contentDescription = null)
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
                        Icon(Icons.AutoMirrored.Rounded.KeyboardArrowRight, contentDescription = null)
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
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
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
                        Icon(
                            imageVector = if (expandedCountry == group.code) Icons.Rounded.KeyboardArrowDown else Icons.AutoMirrored.Rounded.KeyboardArrowRight,
                            contentDescription = null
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
