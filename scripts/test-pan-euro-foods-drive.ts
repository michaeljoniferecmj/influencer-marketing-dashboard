import { GoogleDriveService } from '../services/google-drive';
import { getClient } from '../config/clients';
import * as fs from 'fs';

async function main() {
    const output: string[] = [];
    const log = (msg: string) => {
        console.log(msg);
        output.push(msg);
    };

    const client = getClient('pan-euro-foods');

    if (!client) {
        log('ERROR: Client "pan-euro-foods" not found');
        return;
    }

    log('Pan Euro Foods Drive Content Test');
    log('=====================================');
    log('');
    log(`Content Folder ID: ${client.driveContentFolderId}`);
    log('');

    if (!client.driveContentFolderId) {
        log('ERROR: No driveContentFolderId configured for this client');
        return;
    }

    const driveService = new GoogleDriveService();

    // Step 1: List all folders in the content folder
    log('Step 1: Listing all folders in the content folder...');
    log('');

    try {
        const folders = await driveService.getAllInfluencerFolders(client.driveContentFolderId);

        if (folders.length === 0) {
            log('WARNING: No folders found in the content folder.');
            log('Make sure the service account has access to this folder.');
        } else {
            log(`Found ${folders.length} folders:`);
            log('');
            folders.forEach((folder, index) => {
                log(`  ${index + 1}. ${folder}`);
            });
        }
    } catch (error: any) {
        log(`ERROR listing folders: ${error.message}`);
        fs.writeFileSync('test-output.txt', output.join('\n'));
        return;
    }

    // Step 2: Test fetching content for _stephygee_
    log('');
    log('Step 2: Testing content fetch for "_stephygee_"...');
    log('');

    try {
        const content = await driveService.getInfluencerContent(
            client.driveContentFolderId,
            '_stephygee_'
        );

        log(`Stories found: ${content.stories.length}`);
        if (content.stories.length > 0) {
            log('Sample stories:');
            content.stories.slice(0, 5).forEach((story, index) => {
                log(`  ${index + 1}. ${story.filename} (${story.type})`);
            });
        }

        log('');
        log(`Posts found: ${content.posts.length}`);
        if (content.posts.length > 0) {
            log('Sample posts:');
            content.posts.slice(0, 5).forEach((post, index) => {
                log(`  ${index + 1}. ${post.filename} (${post.type})`);
            });
        }

        if (content.stories.length === 0 && content.posts.length === 0) {
            log('');
            log('WARNING: No content found for _stephygee_');
            log('Possible reasons:');
            log('  - Folder name does not contain "_stephygee_"');
            log('  - Folder exists but contains no images/videos');
            log('  - Service account does not have access to the subfolder');
        }
    } catch (error: any) {
        log(`ERROR fetching content: ${error.message}`);
    }

    log('');
    log('=====================================');
    log('Test complete!');

    // Write output to file
    fs.writeFileSync('test-output.txt', output.join('\n'));
    log('Output written to test-output.txt');
}

main().catch(console.error);
