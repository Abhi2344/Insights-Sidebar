import frappe
from frappe.utils.caching import redis_cache

@frappe.whitelist()
def get_dashboard(dashboard_name):
    if not frappe.has_permission("Insights Dashboard", "read", dashboard_name):
        frappe.throw("Not permitted", frappe.PermissionError)
    return frappe.get_doc("Insights Dashboard", dashboard_name)