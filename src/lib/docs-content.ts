export type SeedDocument = {
  title: string;
  slug: string;
  category: string;
  content: string;
};

export const seedDocuments: SeedDocument[] = [
  {
    title: "Install AWA Migration Plugin",
    slug: "installation",
    category: "Getting started",
    content: `## Requirements\nAWA Migration Plugin 1.0.0 requires WordPress 6.0 or newer and PHP 8.1 or newer.\n\n## Install from a ZIP\n1. In WordPress, open **Plugins → Add New Plugin → Upload Plugin**.\n2. Select the official AWA Migration Plugin ZIP and choose **Install Now**.\n3. Activate the plugin, then open its admin menu in WordPress.\n\nYou can also upload the extracted \`wp-cloneflow\` folder to \`wp-content/plugins/\` and activate it from Plugins.`,
  },
  {
    title: "Getting started",
    slug: "getting-started",
    category: "Getting started",
    content: `## Choose a migration method\nAWA Migration Plugin provides a portable export/import workflow and a direct site-to-site migration workflow. Use export/import when you need an archive to upload to the destination yourself. Use direct migration when both WordPress sites are available.\n\nBefore a migration, review **System Status** in the plugin and ensure you have access to both sites and a current backup.`,
  },
  {
    title: "Export a website",
    slug: "export-guide",
    category: "Migration",
    content: `## Create an export\n1. Open the plugin's **Export** screen on the source site.\n2. Select the website components you want to include, then start the export.\n3. Follow the on-screen progress and download the generated ZIP archive when it is ready.\n\nThe export supports chunked processing and archive integrity checks. Keep every split archive part together when split archives are enabled.`,
  },
  {
    title: "Import and restore",
    slug: "import-guide",
    category: "Migration",
    content: `## Restore on the destination\n1. Install and activate AWA Migration Plugin on the destination WordPress site.\n2. Open the plugin's **Import** screen and upload the exported archive parts.\n3. Confirm the destination details and begin the import.\n4. Keep the browser open and follow the migration progress until completion.\n\nThe importer creates a safety backup before applying changes when that setting is enabled. Importing replaces site data; confirm you selected the intended destination first.`,
  },
  {
    title: "Create and manage backups",
    slug: "backup-guide",
    category: "Backups",
    content: `## Create a backup\nOpen the plugin's **Backups** screen and start a backup. Choose full or selective content where available, then wait for the archive and integrity checks to complete.\n\nBackups are stored in the plugin's protected storage area. Download and store an additional copy somewhere safe before making major site changes.`,
  },
  {
    title: "Roll back a migration",
    slug: "restore-guide",
    category: "Backups",
    content: `## Restore a safety point\nIf a migration needs to be reversed, open the plugin's **Backups** area, identify the safety backup created before the operation, and use the available restore action. Verify the selected restore point and follow the confirmation prompt.\n\nKeep an independent copy of important backups. Do not remove plugin storage files manually while a migration is running.`,
  },
  {
    title: "Troubleshooting migrations",
    slug: "troubleshooting",
    category: "Troubleshooting",
    content: `## If a migration pauses or fails\n- Check **System Status** for server requirements and available capabilities.\n- Review **Activity Logs** for the step and error recorded by the plugin.\n- Confirm the destination has enough disk space and that PHP can process the archive.\n- For direct migration, verify both sites are reachable and use a current, unexpired connection code.\n- Retry resumable work from the plugin interface when offered.\n\nIf the issue persists, contact support with the plugin version and relevant log details. Remove secrets and private site data before sharing logs.`,
  },
  {
    title: "Frequently asked questions",
    slug: "faq",
    category: "Troubleshooting",
    content: `## Does AWA Migration Plugin transfer the whole site?\nThe plugin supports site files and database migration, including themes, plugins, and media in the selected export scope.\n\n## Are URLs updated after migration?\nThe plugin includes serialization-aware search and replace for WordPress database content.\n\n## What versions are required?\nAWA Migration Plugin 1.0.0 requires WordPress 6.0+ and PHP 8.1+.\n\n## Where do I find errors?\nOpen the plugin's **Logs** screen and review the system status page for environment details.`,
  },
];
