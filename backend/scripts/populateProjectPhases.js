const { pool } = require('../middleware/auth');

async function populateProjectPhases() {
    try {
        console.log('Populating project phases...');

        // Get all projects
        const [projects] = await pool.execute('SELECT id, phase FROM projects');
        console.log(`Found ${projects.length} projects`);

        const phaseDefinitions = [
            { name: 'Sales Lead', order: 1 },
            { name: 'Sales Pitch', order: 2 },
            { name: 'Feasibility Study', order: 3 },
            { name: 'Negotiation', order: 4 },
            { name: 'Due Diligence', order: 5 },
            { name: 'DED', order: 6 },
            { name: 'Construction', order: 7 },
            { name: 'Commercial/BAST', order: 8 }
        ];

        for (const project of projects) {
            // Check if phases already exist for this project
            const [existingPhases] = await pool.execute(
                'SELECT COUNT(*) as count FROM project_phases WHERE project_id = ?',
                [project.id]
            );

            if (existingPhases[0].count === 0) {
                console.log(`Initializing phases for project ${project.id}...`);
                
                // Insert all phases for this project
                for (const phaseDef of phaseDefinitions) {
                    const status = phaseDef.name === project.phase ? 'in_progress' : 'not_started';
                    
                    await pool.execute(`
                        INSERT INTO project_phases 
                        (project_id, phase_name, phase_order, status, started_at)
                        VALUES (?, ?, ?, ?, ?)
                    `, [project.id, phaseDef.name, phaseDef.order, status, 
                        phaseDef.name === project.phase ? new Date() : null]);
                }
                console.log(`Phases initialized for project ${project.id}`);
            } else {
                console.log(`Project ${project.id} already has ${existingPhases[0].count} phases`);
            }
        }

        console.log('Project phases population completed');
        process.exit(0);

    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

populateProjectPhases();
