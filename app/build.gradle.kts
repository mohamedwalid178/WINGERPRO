plugins {
    id("com.android.application")
}

android {
    namespace = "com.wingerpro.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.wingerpro.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
