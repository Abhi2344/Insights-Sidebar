import frappe

def on_trash(doc, method):
    # Example cleanup logic
    frappe.publish_realtime("remove_sidebar_item", {"label": doc.label})

@frappe.whitelist()
def get_sidebar_items():
    configs = frappe.get_all("Insights Sidebar Config", fields=["label", "dashboard"])
    return [{"label": c.label, "route": f"insights-viewer/{c.dashboard}"} for c in configs]
