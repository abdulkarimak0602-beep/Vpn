package com.krconnect.vpn.model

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
        CountryGroup(
            code = "JP",
            name = "Japan",
            servers = listOf(
                VpnServer("jp-tyo-1", "JP", "Japan", "Tokyo · Standard", "WireGuard", 54, "103.152.220.41"),
                VpnServer("jp-tyo-2", "JP", "Japan", "Tokyo · Streaming", "HTTPS", 58, "103.152.220.89"),
                VpnServer("jp-osa-1", "JP", "Japan", "Osaka · Gaming", "UDP", 62, "45.76.211.14"),
                VpnServer("jp-osa-2", "JP", "Japan", "Osaka · Low Latency", "WireGuard", 65, "45.76.211.98")
            )
        ),
        CountryGroup(
            code = "SG",
            name = "Singapore",
            servers = listOf(
                VpnServer("sg-1", "SG", "Singapore", "Marina · Core 1", "WireGuard", 38, "139.180.142.19"),
                VpnServer("sg-2", "SG", "Singapore", "Marina · Core 2", "UDP", 41, "139.180.142.73"),
                VpnServer("sg-3", "SG", "Singapore", "Jurong · Gaming", "UDP", 36, "45.32.118.22"),
                VpnServer("sg-4", "SG", "Singapore", "Jurong · VoIP", "UDP", 43, "45.32.118.64"),
                VpnServer("sg-5", "SG", "Singapore", "Changi · Streaming", "HTTPS", 45, "149.28.133.11"),
                VpnServer("sg-6", "SG", "Singapore", "Changi · Privacy", "WireGuard", 44, "149.28.133.87"),
                VpnServer("sg-7", "SG", "Singapore", "Sentosa · Fast 1", "WireGuard", 39, "207.148.72.104"),
                VpnServer("sg-8", "SG", "Singapore", "Sentosa · Fast 2", "HTTPS", 47, "207.148.72.142"),
                VpnServer("sg-9", "SG", "Singapore", "Central · Multi-Hop", "HTTPS", 53, "66.42.51.19"),
                VpnServer("sg-10", "SG", "Singapore", "Central · Backup", "UDP", 49, "66.42.51.201")
            )
        ),
        CountryGroup(
            code = "BD",
            name = "Bangladesh",
            servers = listOf(
                VpnServer("bd-dhk-1", "BD", "Bangladesh", "Gaming/VoIP", "UDP", 42, "103.191.178.187")
            )
        ),
        CountryGroup(
            code = "IN",
            name = "India",
            servers = listOf(
                VpnServer("in-bom-1", "IN", "India", "Mumbai · Standard", "WireGuard", 52, "65.20.71.14"),
                VpnServer("in-bom-2", "IN", "India", "Mumbai · Gaming", "UDP", 49, "65.20.71.92"),
                VpnServer("in-del-1", "IN", "India", "New Delhi · Core", "HTTPS", 58, "139.84.132.44"),
                VpnServer("in-del-2", "IN", "India", "New Delhi · VoIP", "UDP", 61, "139.84.132.118"),
                VpnServer("in-blr-1", "IN", "India", "Bengaluru · Cloud", "WireGuard", 55, "139.84.168.71"),
                VpnServer("in-maa-1", "IN", "India", "Chennai · Direct", "HTTPS", 56, "139.84.172.30")
            )
        ),
        CountryGroup(
            code = "US",
            name = "USA",
            servers = listOf(
                VpnServer("us-nyc-1", "US", "USA", "New York · East", "WireGuard", 138, "45.63.14.92"),
                VpnServer("us-lax-1", "US", "USA", "Los Angeles · West", "UDP", 124, "104.238.152.71"),
                VpnServer("us-mia-1", "US", "USA", "Miami · Streaming", "HTTPS", 146, "108.61.188.39")
            )
        ),
        CountryGroup(
            code = "GB",
            name = "United Kingdom",
            servers = listOf(
                VpnServer("gb-lon-1", "GB", "United Kingdom", "London · Docklands", "WireGuard", 112, "192.248.154.63")
            )
        ),
        CountryGroup(
            code = "AU",
            name = "Australia",
            servers = listOf(
                VpnServer("au-syd-1", "AU", "Australia", "Sydney · Harbour", "WireGuard", 118, "107.191.56.114")
            )
        ),
        CountryGroup(
            code = "DE",
            name = "Germany",
            servers = listOf(
                VpnServer("de-fra-1", "DE", "Germany", "Frankfurt · Privacy", "WireGuard", 106, "95.179.240.82")
            )
        ),
        CountryGroup(
            code = "KR",
            name = "South Korea",
            servers = listOf(
                VpnServer("kr-icn-1", "KR", "South Korea", "Seoul · Gaming", "UDP", 68, "141.164.48.211")
            )
        ),
        CountryGroup(
            code = "ES",
            name = "Spain",
            servers = listOf(
                VpnServer("es-mad-1", "ES", "Spain", "Madrid · Standard", "HTTPS", 129, "209.250.236.49")
            )
        ),
        CountryGroup(
            code = "NL",
            name = "Netherlands",
            servers = listOf(
                VpnServer("nl-ams-1", "NL", "Netherlands", "Amsterdam · Core", "WireGuard", 108, "136.244.104.35")
            )
        ),
        CountryGroup(
            code = "CA",
            name = "Canada",
            servers = listOf(
                VpnServer("ca-tor-1", "CA", "Canada", "Toronto · Standard", "WireGuard", 142, "149.248.55.18")
            )
        ),
        CountryGroup(
            code = "FR",
            name = "France",
            servers = listOf(
                VpnServer("fr-par-1", "FR", "France", "Paris · Core", "HTTPS", 115, "108.61.209.77")
            )
        ),
        CountryGroup(
            code = "AE",
            name = "UAE",
            servers = listOf(
                VpnServer("ae-dxb-1", "AE", "UAE", "Dubai · VoIP", "UDP", 74, "185.217.116.42")
            )
        ),
        CountryGroup(
            code = "BR",
            name = "Brazil",
            servers = listOf(
                VpnServer("br-gru-1", "BR", "Brazil", "Sao Paulo · Core", "WireGuard", 215, "216.238.112.64")
            )
        ),
        CountryGroup(
            code = "SE",
            name = "Sweden",
            servers = listOf(
                VpnServer("se-arn-1", "SE", "Sweden", "Stockholm · Secure", "WireGuard", 122, "70.34.205.91")
            )
        ),
        CountryGroup(
            code = "CH",
            name = "Switzerland",
            servers = listOf(
                VpnServer("ch-zrh-1", "CH", "Switzerland", "Zurich · Vault", "HTTPS", 117, "194.26.212.109")
            )
        )
    )

    val defaultServer: VpnServer = countries
        .first { it.code == "BD" }
        .servers
        .first()
}
