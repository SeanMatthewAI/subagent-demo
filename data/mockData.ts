import { Note, Folder } from '@/types/notes'

export const mockNotes: Note[] = [
  {
    id: '1',
    title: '🐻 Polar Bears',
    content: `
      <div style="margin-bottom: 2rem;">
        <img src="https://images.unsplash.com/photo-1518946222227-364f22132616?w=800&h=400&fit=crop" 
             alt="Polar bear on ice" 
             style="width: 100%; height: 300px; object-fit: cover; border-radius: 8px; margin-bottom: 1.5rem;" />
      </div>
      
      <p>The largest <strong>#bear</strong> in the world and the Arctic's top predator, polar bears are a powerful symbol of the <strong>strength</strong> and <strong>endurance</strong> of the <strong>Arctic</strong>.</p>
      
      <h3>Key Information</h3>
      
      <table style="width: 100%; border-collapse: collapse; margin: 1.5rem 0;">
        <thead>
          <tr style="background: #f8f9fa;">
            <th style="padding: 12px; border: 1px solid #dee2e6; text-align: left;">Information</th>
            <th style="padding: 12px; border: 1px solid #dee2e6; text-align: left;">Detail</th>
            <th style="padding: 12px; border: 1px solid #dee2e6; text-align: left;">Reference</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 12px; border: 1px solid #dee2e6;">Status</td>
            <td style="padding: 12px; border: 1px solid #dee2e6;">Vulnerable</td>
            <td style="padding: 12px; border: 1px solid #dee2e6;"><a href="#" style="color: #0066cc;">Polar Bear Facts 🔗</a></td>
          </tr>
          <tr style="background: #f8f9fa;">
            <td style="padding: 12px; border: 1px solid #dee2e6;">Population</td>
            <td style="padding: 12px; border: 1px solid #dee2e6;">22,000 - 31,000</td>
            <td style="padding: 12px; border: 1px solid #dee2e6;"><a href="#" style="color: #0066cc;">WWF 🔗</a></td>
          </tr>
        </tbody>
      </table>
      
      <p>These magnificent creatures are perfectly adapted to life in the harsh Arctic environment, with their thick fur and layer of fat providing insulation against the extreme cold.</p>
    `,
    folderId: 'bear',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-08-05T14:30:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1518946222227-364f22132616?w=40&h=40&fit=crop'
  },
  {
    id: '2',
    title: '🌱 My green friends',
    content: `
      <h2>Plant Care Tracker</h2>
      <p>Keeping track of all my beloved houseplants and their care schedules.</p>
      
      <h3>Watering Schedule</h3>
      <ul>
        <li><strong>Monstera Deliciosa</strong> - Water every 7-10 days</li>
        <li><strong>Snake Plant</strong> - Water every 2-3 weeks</li>
        <li><strong>Pothos</strong> - Water when soil feels dry</li>
        <li><strong>Fiddle Leaf Fig</strong> - Water weekly, check soil moisture</li>
      </ul>
      
      <h3>Recent Changes</h3>
      <p>Repotted the Monstera today - it was getting root bound! Also moved the Snake Plant to a brighter spot near the east window.</p>
    `,
    folderId: 'untagged',
    createdAt: '2024-08-06T09:15:00Z',
    updatedAt: '2024-08-06T09:15:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=40&h=40&fit=crop'
  },
  {
    id: '3',
    title: 'Coding 101 - Swift',
    content: `
      <h2>Swift Programming Fundamentals</h2>
      
      <h3>Variables and Constants</h3>
      <pre style="background: #f6f8fa; padding: 1rem; border-radius: 6px; overflow-x: auto;"><code>// Constants
let name = "John"
let age = 25

// Variables  
var score = 0
var isPlaying = true</code></pre>
      
      <h3>Functions</h3>
      <pre style="background: #f6f8fa; padding: 1rem; border-radius: 6px; overflow-x: auto;"><code>func greet(person: String) -> String {
    return "Hello, \\(person)!"
}

let greeting = greet(person: "Alice")
print(greeting) // Hello, Alice!</code></pre>
      
      <h3>Classes and Structures</h3>
      <p>Swift provides both classes and structures for defining custom types. Structures are value types, while classes are reference types.</p>
    `,
    folderId: 'code',
    createdAt: '2024-07-10T16:20:00Z',
    updatedAt: '2024-07-10T18:45:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=40&h=40&fit=crop'
  },
  {
    id: '4',
    title: 'Homemade Pizza Recipe',
    content: `
      <div style="margin-bottom: 2rem;">
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=300&fit=crop" 
             alt="Homemade pizza" 
             style="width: 100%; height: 250px; object-fit: cover; border-radius: 8px; margin-bottom: 1.5rem;" />
      </div>
      
      <h2>Classic Margherita Pizza</h2>
      
      <h3>Ingredients</h3>
      <h4>For the dough:</h4>
      <ul>
        <li>3 cups all-purpose flour</li>
        <li>1 cup warm water</li>
        <li>2¼ tsp active dry yeast</li>
        <li>2 tbsp olive oil</li>
        <li>1 tsp salt</li>
        <li>1 tsp sugar</li>
      </ul>
      
      <h4>For the toppings:</h4>
      <ul>
        <li>1 cup pizza sauce</li>
        <li>8 oz fresh mozzarella, sliced</li>
        <li>Fresh basil leaves</li>
        <li>Extra virgin olive oil</li>
        <li>Salt and pepper to taste</li>
      </ul>
      
      <h3>Instructions</h3>
      <ol>
        <li><strong>Make the dough:</strong> Mix yeast with warm water and sugar. Let sit for 5 minutes until foamy.</li>
        <li><strong>Combine ingredients:</strong> Mix flour and salt, then add yeast mixture and olive oil.</li>
        <li><strong>Knead:</strong> Knead for 8-10 minutes until smooth and elastic.</li>
        <li><strong>Rise:</strong> Let dough rise in oiled bowl for 1 hour until doubled.</li>
        <li><strong>Shape:</strong> Roll out dough on floured surface to desired thickness.</li>
        <li><strong>Top:</strong> Spread sauce, add mozzarella and basil.</li>
        <li><strong>Bake:</strong> Bake at 475°F (245°C) for 10-12 minutes until crust is golden.</li>
      </ol>
      
      <p><em>Pro tip: For extra crispy crust, pre-bake the dough for 3-4 minutes before adding toppings!</em></p>
    `,
    folderId: 'recipe',
    createdAt: '2024-07-08T19:30:00Z',
    updatedAt: '2024-07-08T20:15:00Z',
    thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=40&h=40&fit=crop'
  }
]

export const mockFolders: Folder[] = [
  {
    id: 'notes',
    name: 'Notes',
    children: [
      { id: 'untagged', name: 'Untagged', emoji: '🏷️' },
      { id: 'todo', name: 'Todo', emoji: '✅' },
      { id: 'today', name: 'Today', emoji: '📅' },
      { id: 'locked', name: 'Locked', emoji: '🔒' },
      { id: 'archive', name: 'Archive', emoji: '📦' },
      { id: 'trash', name: 'Trash', emoji: '🗑️' }
    ]
  },
  {
    id: 'personal',
    name: 'personal',
    count: 2,
    children: [
      { id: 'bear', name: 'bear', count: 2, emoji: '🐻' },
      { id: 'family', name: 'family', emoji: '👨‍👩‍👧‍👦' },
      { id: 'health', name: 'health', emoji: '🏥' },
      { id: 'blog-post', name: 'blog post', emoji: '📝' },
      { id: 'code', name: 'code', emoji: '💻' },
      { id: 'recipe', name: 'recipe', emoji: '🍳' },
      { id: 'science', name: 'science', emoji: '🔬' },
      { id: 'study', name: 'study', emoji: '📚' },
      { id: 'travel', name: 'travel', emoji: '✈️' }
    ]
  }
]