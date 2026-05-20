import frappe

def on_trash(doc, method):
    frappe.publish_realtime("remove_sidebar_item", {"label": doc.label})
