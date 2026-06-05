const ext_file_vscode = {
  recommendations: [
    'SPGoding.datapack-language-server',
    'SuperAnt.mc-dp-icons',
    'Misodee.worldgen-tools',
    'MinecraftCommands.syntax-mcfunction',
    'Misodee.vscode-nbt',
  ]
}

const README_CONTENT = `# Datapack {{name}}

This datapack was generated using the VSCode Datapack Generator extension.

## Namespace

The namespace for this datapack is \`{{namespace}}\`.

## Minecraft Version

This datapack is designed for Minecraft version \`{{mcVersion}}\`.

## Structure

The datapack follows the standard Minecraft datapack structure. You can add your functions, advancements, loot tables, and other resources under the \`data/{{namespace}}\` directory.
Feel free to modify and expand the datapack as needed!

## Usage

To use this datapack, place it in the \`datapacks\` folder of your Minecraft world. Have fun creating with your new datapack!
`

/**
 * A flattened list of paths (folders and files) that typically composes a datapack.
 * Paths are relative to the datapack root.
 *
 * You can extend this list or use templating tokens like {{namespace}} in filenames.
 */
export const DATAPACK_STRUCTURE = {
  folders: [
    '.vscode',
    'data',
    'data/{{namespace}}',
    'data/{{namespace}}/function',
    'data/{{namespace}}/structure',
    'data/{{namespace}}/tags',
    'data/{{namespace}}/tags/function',
    'data/{{namespace}}/tags/block',
    'data/{{namespace}}/tags/item',
    'data/{{namespace}}/tags/entity_type',
    'data/{{namespace}}/tags/fluid',
    'data/{{namespace}}/tags/game_event',
    'data/{{namespace}}/tags/biome',
    'data/{{namespace}}/tags/flat_level_generator_preset',
    'data/{{namespace}}/tags/world_preset',
    'data/{{namespace}}/tags/strucuture',
    'data/{{namespace}}/tags/cat_variant',
    'data/{{namespace}}/tags/point_of_interest_type',
    'data/{{namespace}}/tags/painting_variant',
    'data/{{namespace}}/tags/banner_pattern',
    'data/{{namespace}}/tags/instrument',
    'data/{{namespace}}/tags/damage_type',
    'data/{{namespace}}/tags/enchantment',
    'data/{{namespace}}/tags/dialog',
    'data/{{namespace}}/tags/timeline',
    'data/{{namespace}}/advancement',
    'data/{{namespace}}/advancement/adventure',
    'data/{{namespace}}/advancement/end',
    'data/{{namespace}}/advancement/husbandry',
    'data/{{namespace}}/advancement/nether',
    'data/{{namespace}}/advancement/recipes',
    'data/{{namespace}}/advancement/story',
    'data/{{namespace}}/banner_pattern',
    'data/{{namespace}}/cat_variant',
    'data/{{namespace}}/chat_type',
    'data/{{namespace}}/chicken_variant',
    'data/{{namespace}}/cow_variant',
    'data/{{namespace}}/damage_type',
    'data/{{namespace}}/dialog',
    'data/{{namespace}}/dimension',
    'data/{{namespace}}/dimension_type',
    'data/{{namespace}}/enchantment',
    'data/{{namespace}}/enchantment_provider',
    'data/{{namespace}}/frog_variant',
    'data/{{namespace}}/instruent',
    'data/{{namespace}}/item_modifier',
    'data/{{namespace}}/jukebox_song',
    'data/{{namespace}}/loot_table',
    'data/{{namespace}}/loot_table/archaeology',
    'data/{{namespace}}/loot_table/blocks',
    'data/{{namespace}}/loot_table/chests',
    'data/{{namespace}}/loot_table/dispensers',
    'data/{{namespace}}/loot_table/entities',
    'data/{{namespace}}/loot_table/equipment',
    'data/{{namespace}}/loot_table/gameplay',
    'data/{{namespace}}/loot_table/pots',
    'data/{{namespace}}/loot_table/shearing',
    'data/{{namespace}}/loot_table/spawners',
    'data/{{namespace}}/painting_variant',
    'data/{{namespace}}/predicate',
    'data/{{namespace}}/recipe',
    'data/{{namespace}}/test_environment',
    'data/{{namespace}}/test_instcance',
    'data/{{namespace}}/timeline',
    'data/{{namespace}}/trial_spawner',
    'data/{{namespace}}/trim_material',
    'data/{{namespace}}/trim_pattern',
    'data/{{namespace}}/wolf_spund_variant',
    'data/{{namespace}}/wolf_variant',
    'data/{{namespace}}/worldgen',
    'data/{{namespace}}/worldgen/biome',
    'data/{{namespace}}/worldgen/configured_carver',
    'data/{{namespace}}/worldgen/configured_feature',
    'data/{{namespace}}/worldgen/density_function',
    'data/{{namespace}}/worldgen/noise',
    'data/{{namespace}}/worldgen/noise_settings',
    'data/{{namespace}}/worldgen/placed_feature',
    'data/{{namespace}}/worldgen/processor_list',
    'data/{{namespace}}/worldgen/structure',
    'data/{{namespace}}/worldgen/structure/ancient_city',
    'data/{{namespace}}/worldgen/structure/bastion',
    'data/{{namespace}}/worldgen/structure/end_city',
    'data/{{namespace}}/worldgen/structure/fossil',
    'data/{{namespace}}/worldgen/structure/igloo',
    'data/{{namespace}}/worldgen/structure/nether_fossils',
    'data/{{namespace}}/worldgen/structure/pillager_outpost',
    'data/{{namespace}}/worldgen/structure/ruined_portals',
    'data/{{namespace}}/worldgen/structure/shipwreck',
    'data/{{namespace}}/worldgen/structure/trail_ruins',
    'data/{{namespace}}/worldgen/structure/trial_chambers',
    'data/{{namespace}}/worldgen/structure/underwater_ruins',
    'data/{{namespace}}/worldgen/structure/village',
    'data/{{namespace}}/worldgen/structure/woodland_mansion',
    'data/{{namespace}}/worldgen/structure_set',
    'data/{{namespace}}/worldgen/template_pool',
    'data/{{namespace}}/worldgen/world_preset',
    'data/{{namespace}}/flat_level_generator_preset',
    'data/{{namespace}}/multi_noise_biome_source_parameter_list',
    'data/minecraft',
    'data/minecraft/tags',
    'data/minecraft/tags/functions',
    'pack.mcmeta' // kept here for clarity but it's a file, not a folder — handled separately
  ],
  files: {
    '.vscode/settings.json': JSON.stringify({}, null, 2),
    '.vscode/extensions.json': JSON.stringify(ext_file_vscode, null, 2),
    'pack.mcmeta': 'GENERATED', // content generated via getPackMcmeta
    'data/minecraft/tags/function/load.json': JSON.stringify({ values: ['{{namespace}}:load'] }, null, 2),
    'data/{{namespace}}/function/load.mcfunction': '# load\nsay Hello from datapack',
    'README.md': README_CONTENT
  }
} as const satisfies {
  folders: Array<string>;
  files: Record<string, string>;
}
