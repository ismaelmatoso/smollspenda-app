import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate
    @Environment(\.scenePhase) private var phase
    /// Chosen in the app's settings (ScreenGuardPlugin): the picture of the last screen that the app switcher shows must not have content.
    @AppStorage(ScreenGuardPlugin.key) private var hideRecents = false

    var body: some Scene {
        WindowGroup {
            CapacitorView()
                .ignoresSafeArea()
                .overlay {
                    if hideRecents && phase != .active {
                        Color(uiColor: .systemBackground)
                            .overlay(Image("Splash").resizable().scaledToFill())
                            .ignoresSafeArea()
                    }
                }
                .onOpenURL { url in
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
