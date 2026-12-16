<p align="center">
  <a href="https://www.medusajs.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://user-images.githubusercontent.com/59018053/229103275-b5e482bb-4601-46e6-8142-244f531cebdb.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    <img alt="Medusa logo" src="https://user-images.githubusercontent.com/59018053/229103726-e5b529a3-9b3f-4970-8a1f-c6af37f087bf.svg">
    </picture>
  </a>
</p>
<h1 align="center">
  @medusajs/cloud
</h1>

<p align="center">
Adds Medusa Cloud integration APIs and announcement preferences to the Medusa Admin.
</p>

## Usage

The plugin is added automatically to every Medusa project, whether it runs on [Medusa Cloud](https://docs.medusajs.com/cloud) or is self-hosted. You don't need to install or configure it.

This white-label fork intentionally does not register the "What's new" button or sidebar announcement card. Announcement data and preference APIs remain available when the plugin is loaded.

Choose the announcements your team sees in **Settings > Announcements**: security updates, feature announcements, and Cloud announcements. If you use role-based access control (RBAC), add the `cloud_announcement:read` policy to a role to let its users access these settings, and `cloud_announcement:update` to let them change them.

## Options

| Option | Env variable | Description |
| --- | --- | --- |
| `apiUrl` | `MEDUSA_CLOUD_API_URL` | Base URL of the Medusa Cloud API. Defaults to `https://api.prod.medusajs.cloud`. |
| `organizationId` | `MEDUSA_CLOUD_ORGANIZATION_ID` | Medusa Cloud organization ID, used to link announcements to your organization's Cloud dashboard. |
| `planHandle` | `MEDUSA_CLOUD_PLAN_HANDLE` | Handle of your Medusa Cloud plan, used to include announcements targeted at the plan. |
| `disabled` | none | Set to `true` to disable the plugin. It isn't loaded, so no announcement APIs or settings page are added. |

## Resources

- [Plugins documentation](https://docs.medusajs.com/learn/fundamentals/plugins)
- [Medusa Cloud documentation](https://docs.medusajs.com/cloud)
