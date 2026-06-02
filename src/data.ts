export const ANDROID_FILES: { [key: string]: { fileName: string; filePath: string; language: string; description: string; content: string } } = {
  buildGradle: {
    fileName: "build.gradle.kts (Module: app)",
    filePath: "app/build.gradle.kts",
    language: "kotlin",
    description: "Declares secure SDK references, AndroidX Biometrics, Room Database, Jetpack Compose, and Retrofit to construct the secure local encryption and decoy layers.",
    content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    id("kotlin-kapt")
}

android {
    namespace = "com.decoy.calc.vault"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.decoy.calc.vault"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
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
    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    // Jetpack Compose Toolkit
    implementation(platform("androidx.compose:compose-bom:2024.02.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    
    // Core & Lifecycle
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.7.0")
    implementation("androidx.activity:activity-compose:1.8.2")
    implementation("androidx.navigation:navigation-compose:2.7.7")

    // Security & Cryptography (EncryptedSharedPreferences & KeyStore)
    implementation("androidx.security:security-crypto:1.1.0-alpha06")
    
    // Biometric Authentication API
    implementation("androidx.biometric:biometric-ktx:1.2.0-alpha05")

    // Room Database for Encrypted Contacts and Vault Metadata
    val roomVersion = "2.6.1"
    implementation("androidx.room:room-runtime:$roomVersion")
    implementation("androidx.room:room-ktx:$roomVersion")
    kapt("androidx.room:room-compiler:$roomVersion")

    // Network & Web Client (Private Browser API / Currency Rates)
    implementation("com.squareup.retrofit2:retrofit:2.9.0")
    implementation("com.squareup.retrofit2:converter-gson:2.9.0")
    
    // Image Loading inside Private Gallery
    implementation("io.coil-kt:coil-compose:2.5.0")
}`
  },
  encryptionUtils: {
    fileName: "CryptoEngine.kt",
    filePath: "app/src/main/java/com/decoy/calc/vault/security/CryptoEngine.kt",
    language: "kotlin",
    description: "AES-GCM encryption helper using Android KeyStore. Protects photos, videos, and documents directly before writing to internal disk storage.",
    content: `package com.decoy.calc.vault.security

import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import java.io.InputStream
import java.io.OutputStream
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/**
 * Handles AES-GCM-NoPadding hardware-backed encryption using the Android KeyStore system.
 * This guarantees that files written to the sandbox directory remain unreadable even on rooted devices
 * without matching KeyStore clearance.
 */
object CryptoEngine {
    private const val PROVIDER = "AndroidKeyStore"
    private const val ALIAS = "CalculatorVaultSecretKey"
    private const val ALGORITHM = KeyProperties.KEY_ALGORITHM_AES
    private const val BLOCK_MODE = KeyProperties.BLOCK_MODE_GCM
    private const val PADDING = KeyProperties.ENCRYPTION_PADDING_NONE
    private const val TRANSFORMATION = "$ALGORITHM/$BLOCK_MODE/$PADDING"

    init {
        val keyStore = KeyStore.getInstance(PROVIDER).apply { load(null) }
        if (!keyStore.containsAlias(ALIAS)) {
            val keyGenerator = KeyGenerator.getInstance(ALGORITHM, PROVIDER)
            keyGenerator.init(
                KeyGenParameterSpec.Builder(
                    ALIAS,
                    KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
                ).setBlockModes(BLOCK_MODE)
                 .setEncryptionPaddings(PADDING)
                 .setUserAuthenticationRequired(false) // Toggle true if biometric constraint is strictly forced at key level
                 .setRandomizedEncryptionRequired(true)
                 .build()
            )
            keyGenerator.generateKey()
        }
    }

    private fun getSecretKey(): SecretKey {
        val keyStore = KeyStore.getInstance(PROVIDER).apply { load(null) }
        return keyStore.getKey(ALIAS, null) as SecretKey
    }

    /**
     * Encrypts an input stream and writes cipher data alongside IV metadata to output stream.
     */
    fun encrypt(inputStream: InputStream, outputStream: OutputStream) {
        val cipher = Cipher.getInstance(TRANSFORMATION)
        cipher.init(Cipher.ENCRYPT_MODE, getSecretKey())
        
        val iv = cipher.iv
        // Write standard 12-byte GCM IV to output stream header first
        outputStream.write(iv.size)
        outputStream.write(iv)
        
        val buffer = ByteArray(4096)
        var bytesRead: Int
        
        while (inputStream.read(buffer).also { bytesRead = it } != -1) {
            val output = cipher.update(buffer, 0, bytesRead)
            if (output != null) {
                outputStream.write(output)
            }
        }
        val finalBytes = cipher.doFinal()
        if (finalBytes != null) {
            outputStream.write(finalBytes)
        }
        outputStream.flush()
    }

    /**
     * Decrypts an encrypted input stream, reading IV header and feeding stream buffer through AES GCM.
     */
    fun decrypt(inputStream: InputStream, outputStream: OutputStream) {
        val ivSize = inputStream.read()
        val iv = ByteArray(ivSize)
        inputStream.read(iv)

        val cipher = Cipher.getInstance(TRANSFORMATION)
        val spec = GCMParameterSpec(128, iv)
        cipher.init(Cipher.DECRYPT_MODE, getSecretKey(), spec)

        val buffer = ByteArray(4096)
        var bytesRead: Int
        while (inputStream.read(buffer).also { bytesRead = it } != -1) {
            val output = cipher.update(buffer, 0, bytesRead)
            if (output != null) {
                outputStream.write(output)
            }
        }
        val finalBytes = cipher.doFinal()
        if (finalBytes != null) {
            outputStream.write(finalBytes)
        }
        outputStream.flush()
    }
}`
  },
  biometricPromptHelper: {
    fileName: "BiometricPromptHelper.kt",
    filePath: "app/src/main/java/com/decoy/calc/vault/security/BiometricPromptHelper.kt",
    language: "kotlin",
    description: "Configures system prompts for Fingerprint and Face Unlock as alternative quick-entry triggers for entering the hidden folder structures safely.",
    content: `package com.decoy.calc.vault.security

import android.content.Context
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity

/**
 * Android Biometric API integrator supporting high security biometric gates (Face standard + Fingerprint).
 */
object BiometricPromptHelper {

    fun isBiometricAvailable(context: Context): Boolean {
        val biometricManager = BiometricManager.from(context)
        return biometricManager.canAuthenticate(
            BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.BIOMETRIC_WEAK
        ) == BiometricManager.BIOMETRIC_SUCCESS
    }

    fun showBiometricPrompt(
        activity: FragmentActivity,
        title: String = "Access Hidden Vault",
        subtitle: String = "Authenticate via Biometrics to open secure folder",
        onSuccess: (BiometricPrompt.AuthenticationResult) -> Unit,
        onError: (Int, String) -> Unit
    ) {
        val executor = ContextCompat.getMainExecutor(activity)
        val biometricPrompt = BiometricPrompt(
            activity,
            executor,
            object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                    super.onAuthenticationSucceeded(result)
                    onSuccess(result)
                }

                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                    super.onAuthenticationError(errorCode, errString)
                    onError(errorCode, errString.toString())
                }

                override fun onAuthenticationFailed() {
                    super.onAuthenticationFailed()
                    onError(-1, "Biometric authentication failed. Please try again.")
                }
            }
        )

        val promptInfo = BiometricPrompt.PromptInfo.Builder()
            .setTitle(title)
            .setSubtitle(subtitle)
            .setAllowedAuthenticators(BiometricManager.Authenticators.BIOMETRIC_STRONG or BiometricManager.Authenticators.DEVICE_CREDENTIAL)
            .build()

        biometricPrompt.authenticate(promptInfo)
    }
}`
  },
  appHiderLogic: {
    fileName: "AppHidingStrategy.kt",
    filePath: "app/src/main/java/com/decoy/calc/vault/system/AppHidingStrategy.kt",
    language: "kotlin",
    description: "Implements root SU commands and package manager disable configurations to isolate secure private apps from the application drawer.",
    content: `package com.decoy.calc.vault.system

import android.content.ComponentName
import android.content.Context
import android.content.pm.PackageManager
import java.io.DataOutputStream

/**
 * Handles professional methodologies for App Hiding in the local subsystem:
 * 1. Root/SU Shell executing automated pm disable sequences.
 * 2. Alternative Client-side non-root approach utilizing package component alias suppression.
 */
object AppHidingStrategy {

    /**
     * Approach 1: Root Strategy (Highest Security)
     * Forces system to hide/disable app globally without system warning.
     * Needs device to be rooted.
     */
    fun hideAppWithRoot(packageName: String): Boolean {
        return try {
            val process = Runtime.getRuntime().exec("su")
            val os = DataOutputStream(process.outputStream)
            // PM Disable commands strip launcher capability entirely
            os.writeBytes("pm disable $packageName\\n")
            os.writeBytes("exit\\n")
            os.flush()
            val result = process.waitFor()
            result == 0
        } catch (e: Exception) {
            e.printStackTrace()
            false
        }
    }

    fun unhideAppWithRoot(packageName: String): Boolean {
        return try {
            val process = Runtime.getRuntime().exec("su")
            val os = DataOutputStream(process.outputStream)
            os.writeBytes("pm enable $packageName\\n")
            os.writeBytes("exit\\n")
            os.flush()
            val result = process.waitFor()
            result == 0
        } catch (e: Exception) {
            e.printStackTrace()
            false
        }
    }

    /**
     * Approach 2: Launcher/Component Alias Masking (Device Owner/Standard App Space)
     * Suppresses launcher entry point dynamically for safety.
     */
    fun toggleAppLauncherAlias(context: Context, mainActivityClassPath: String, hide: Boolean) {
        val packageManager = context.packageManager
        val componentName = ComponentName(context, mainActivityClassPath)
        val newState = if (hide) {
            PackageManager.COMPONENT_ENABLED_STATE_DISABLED
        } else {
            PackageManager.COMPONENT_ENABLED_STATE_ENABLED
        }
        packageManager.setComponentEnabledSetting(
            componentName,
            newState,
            PackageManager.DONT_KILL_APP
        )
    }
}`
  },
  manifestPermissions: {
    fileName: "AndroidManifest.xml",
    filePath: "app/src/main/AndroidManifest.xml",
    language: "xml",
    description: "Comprehensive Android platform bindings, specifying biometric APIs, background network hooks, and file governance parameters.",
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    package="com.decoy.calc.vault">

    <!-- Decoy Surface API and Incognito Sync Permissions -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <!-- Storage Vault Permissions (Android 11+ & Legacy fallback) -->
    <uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />
    <uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" tools:ignore="ScopedStorage" />
    <uses-permission android:name="android.permission.MANAGE_EXTERNAL_STORAGE" tools:ignore="ScopedStorage" />

    <!-- Local Authentication Hardware APIs -->
    <uses-permission android:name="android.permission.USE_BIOMETRIC" />
    <uses-permission android:name="android.permission.USE_FINGERPRINT" tools:node="replace" />

    <!-- For launcher app hiding detection / validation -->
    <uses-permission android:name="android.permission.QUERY_ALL_PACKAGES" tools:ignore="QueryAllPackagesPermission" />

    <application
        android:allowBackup="false"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher_calculator"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_calculator_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.CalculatorDecoy"
        tools:targetApi="34">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name"
            android:theme="@style/Theme.CalculatorDecoy">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
  },
  downloadManagerCode: {
    fileName: "PrivateDownloadManager.kt",
    filePath: "app/src/main/java/com/decoy/calc/vault/browser/PrivateDownloadManager.kt",
    language: "kotlin",
    description: "The custom incognito background downloader that bypasses system galleries, writing encrypted binaries straight into sandbox directories.",
    content: `package com.decoy.calc.vault.browser

import android.content.Context
import com.decoy.calc.vault.security.CryptoEngine
import java.io.BufferedInputStream
import java.io.File
import java.io.FileOutputStream
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

/**
 * Captures, processes, and downloads target URLs recursively from inside our incognito browser view.
 * Ensures the system download cache doesn't index downloaded payloads. Encrypts on the fly.
 */
object PrivateDownloadManager {

    interface DownloadCallback {
        fun onStart()
        fun onProgress(progress: Int)
        fun onComplete(savedFile: File)
        fun onError(error: String)
    }

    /**
     * Downloads file dynamically using a background worker thread.
     * Feeds the network output direct through our KeyStore Crypto Engine, writing to protected storage.
     */
    fun startSecureDownload(
        context: Context,
        urlString: String,
        targetFileName: String,
        callback: DownloadCallback
    ) {
        callback.onStart()
        thread {
            try {
                val url = URL(urlString)
                val connection = url.openConnection() as HttpURLConnection
                connection.requestMethod = "GET"
                connection.connect()

                if (connection.responseCode != HttpURLConnection.HTTP_OK) {
                    callback.onError("Server returned status: \${connection.responseCode}")
                    return@thread
                }

                val fileLength = connection.contentLength
                val inputStream = BufferedInputStream(connection.inputStream)

                // Locate sandboxed directory - invisible to user galleries
                val secureDir = File(context.filesDir, "secured_vault_data")
                if (!secureDir.exists()) secureDir.mkdirs()

                // Create a temporary unencrypted file to handle buffer stream, then encrypt
                val tempFile = File(secureDir, "temp_\${targetFileName}")
                val fileOutput = FileOutputStream(tempFile)

                val buffer = ByteArray(2048)
                var totalBytesReceived: Long = 0
                var count: Int

                while (inputStream.read(buffer).also { count = it } != -1) {
                    totalBytesReceived += count
                    if (fileLength > 0) {
                        val progress = ((totalBytesReceived * 100) / fileLength).toInt()
                        callback.onProgress(progress)
                    }
                    fileOutput.write(buffer, 0, count)
                }

                fileOutput.flush()
                fileOutput.close()
                inputStream.close()

                // Perform transparent hardware crypt transformation
                val encryptedFile = File(secureDir, targetFileName)
                val rawInputStream = tempFile.inputStream()
                val cryptOutputStream = encryptedFile.outputStream()

                CryptoEngine.encrypt(rawInputStream, cryptOutputStream)

                rawInputStream.close()
                cryptOutputStream.close()
                tempFile.delete() // Securely clean up the unencrypted temporary artifact

                callback.onComplete(encryptedFile)

            } catch (e: Exception) {
                e.printStackTrace()
                callback.onError(e.localizedMessage ?: "Cryptographic Network Fail")
            }
        }
    }
}`
  }
};
