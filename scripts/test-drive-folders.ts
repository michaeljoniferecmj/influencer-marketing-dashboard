import { GoogleDriveService } from "../services/google-drive";
import { getClient } from "../config/clients";

async function main() {
  const client = getClient("keystone-cosmetics");
  if (!client) {
    console.error("Client not found");
    return;
  }

  const driveService = new GoogleDriveService();

  console.log("📁 Fetching folders from Google Drive...\n");

  // List all folders in the Keystone Cosmetics content folder
  const folders = await driveService.getAllInfluencerFolders(client.driveContentFolderId);

  console.log(`Found ${folders.length} folders:\n`);

  folders.forEach((folder, index) => {
    console.log(`${index + 1}. ${folder}`);
  });
}

main().catch(console.error);
