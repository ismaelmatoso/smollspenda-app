import SwiftUI
import Capacitor

/// The page, plus the native parts that belong only to this app.
class MainViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(ScreenGuardPlugin())
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        MainViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/// Same name and call as ScreenGuardPlugin.java. iOS lets an app hide its picture in the app switcher (App.swift does it), but never block screenshots.
@objc(ScreenGuardPlugin)
public class ScreenGuardPlugin: CAPPlugin, CAPBridgedPlugin {
    static let key = "smollspenda-guard-recents"
    public let identifier = "ScreenGuardPlugin"
    public let jsName = "ScreenGuard"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "set", returnType: CAPPluginReturnPromise)
    ]

    @objc func set(_ call: CAPPluginCall) {
        UserDefaults.standard.set(call.getBool("recents", false), forKey: Self.key)
        call.resolve()
    }
}
