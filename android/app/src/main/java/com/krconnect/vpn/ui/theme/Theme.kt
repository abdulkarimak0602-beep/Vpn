package com.krconnect.vpn.ui.theme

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
