import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import FirebaseCore
import FirebaseMessaging
import UserNotifications

@main
class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate, MessagingDelegate {
  var window: UIWindow?

  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // ── Firebase ────────────────────────────────────────────────────────────
    // Reads GoogleService-Info.plist from the bundle. Must be added to the
    // Xcode project before shipping — see docs/ios-setup.md.
    FirebaseApp.configure()

    // ── Google Maps ─────────────────────────────────────────────────────────
    // react-native-maps falls back to Apple Maps on iOS unless the GoogleMaps
    // pod is explicitly linked (via use_frameworks + a pod entry). We ship v1
    // with Apple Maps on iOS to keep the build simple; the GMSApiKey stays in
    // Info.plist for when we opt into Google Maps parity later.

    // ── Push notifications ──────────────────────────────────────────────────
    UNUserNotificationCenter.current().delegate = self
    Messaging.messaging().delegate = self
    application.registerForRemoteNotifications()

    // ── React Native bootstrap ──────────────────────────────────────────────
    // Only the factory is created here. The window is created and React Native
    // is started in SceneDelegate (below), because apps built with the iOS 27
    // SDK must use the UIScene lifecycle — iOS 27 kills an app at launch
    // (UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption) if it
    // still creates its window in didFinishLaunching.
    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    return true
  }

  // ── UIScene lifecycle ─────────────────────────────────────────────────────
  // Mirrors the UIApplicationSceneManifest in Info.plist; returning the
  // delegate class here as well keeps the app launching even if the plist
  // entry is ever edited out.
  func application(_ application: UIApplication,
                   configurationForConnecting connectingSceneSession: UISceneSession,
                   options: UIScene.ConnectionOptions) -> UISceneConfiguration {
    let config = UISceneConfiguration(name: "Default Configuration",
                                      sessionRole: connectingSceneSession.role)
    config.delegateClass = SceneDelegate.self
    return config
  }

  // ── APNS token → Firebase Messaging ───────────────────────────────────────
  func application(_ application: UIApplication,
                   didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
    Messaging.messaging().apnsToken = deviceToken
  }

  // Foreground notifications — let iOS show the banner + play sound instead of
  // silently dropping the alert while the user is in the app.
  func userNotificationCenter(_ center: UNUserNotificationCenter,
                              willPresent notification: UNNotification,
                              withCompletionHandler completionHandler:
                                @escaping (UNNotificationPresentationOptions) -> Void) {
    completionHandler([.banner, .sound, .badge])
  }
}

// Lives in this file (not its own SceneDelegate.swift) so no Xcode project
// file change is needed to compile it.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(_ scene: UIScene,
             willConnectTo session: UISceneSession,
             options connectionOptions: UIScene.ConnectionOptions) {
    guard let windowScene = scene as? UIWindowScene,
          let appDelegate = UIApplication.shared.delegate as? AppDelegate,
          let factory = appDelegate.reactNativeFactory else { return }

    let window = UIWindow(windowScene: windowScene)
    self.window = window
    // Some native libraries still look up UIApplication.delegate.window.
    appDelegate.window = window

    factory.startReactNative(
      withModuleName: "TaxiMobile",
      in: window,
      launchOptions: nil
    )
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}
