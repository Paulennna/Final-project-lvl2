// API Ninjas Exercise API - FREE and works without authentication for testing
const url = 'https://api.api-ninjas.com/v1/exercises';

// Map muscle groups
const muscleGroups = {
    push: ['chest', 'triceps', 'shoulders'],
    pull: ['biceps', 'lats', 'traps'],
    legs: ['quadriceps', 'hamstrings', 'glutes', 'calves'],
    cardio: ['cardio']
};

const buttons = document.querySelectorAll('.muscle-btn');
const loadingDiv = document.getElementById('loading');
const container = document.getElementById('exercises');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const day = btn.id;
        
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        loadExercises(day);
    });
});

async function loadExercises(day) {
    loadingDiv.classList.remove('hidden');
    container.innerHTML = '';
    
    const muscles = muscleGroups[day];
    const allExercises = [];
    
    try {
        // Fetch exercises for each muscle in the group
        for (const muscle of muscles) {
            const response = await axios.get(url, {
                params: {
                    muscle: muscle,
                    offset: 0
                },
                headers: {
                    'X-Api-Key': 'DEMO_KEY' // This won't work - user needs their own key
                }
            });
            
            if (response.data && response.data.length > 0) {
                allExercises.push(...response.data);
            }
        }
        
        // Get first 8 exercises
        const exercises = allExercises.slice(0, 8);
        
        if (exercises.length > 0) {
            console.log('✅ Successfully fetched from API:', exercises);
            displayExercises(exercises);
        } else {
            throw new Error('No exercises returned from API');
        }
        
    } catch (error) {
        console.error('❌ API Error:', error.message);
        
        // Show error message with instructions
        container.innerHTML = `
            <div class="no-exercises" style="text-align: left; padding: 30px;">
                <h3 style="color: var(--secondary-color); margin-bottom: 15px;">⚠️ API Setup Required</h3>
                <p style="margin-bottom: 10px;">To use the live API, you need a FREE API key:</p>
                <ol style="margin-left: 20px; line-height: 1.8;">
                    <li>Go to <a href="https://api-ninjas.com/register" target="_blank" style="color: var(--accent-color);">api-ninjas.com/register</a></li>
                    <li>Sign up for a FREE account (no credit card)</li>
                    <li>Copy your API key</li>
                    <li>Replace 'DEMO_KEY' in the code with your actual key</li>
                </ol>
                <p style="margin-top: 15px; font-size: 0.9em; opacity: 0.8;">
                    <strong>Free tier:</strong> 50,000 requests/month
                </p>
            </div>
        `;
    }
    
    loadingDiv.classList.add('hidden');
}

function displayExercises(exerciseList) {
    if (!exerciseList || exerciseList.length === 0) {
        container.innerHTML = '<p class="no-exercises">No exercises found.</p>';
        return;
    }
    
    exerciseList.forEach(exercise => {
        const card = document.createElement('div');
        card.className = 'exercise-card';
        
        const name = exercise.name || 'Unknown Exercise';
        const type = exercise.type || 'strength';
        const difficulty = exercise.difficulty || 'intermediate';
        const instructions = exercise.instructions || 'No instructions available.';
        
        card.innerHTML = `
            <h3>${name}</h3>
            <div class="category">${type} - ${difficulty}</div>
            <div class="description">${instructions.substring(0, 150)}${instructions.length > 150 ? '...' : ''}</div>
        `;
        
        container.appendChild(card);
    });
}