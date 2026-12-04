const topics=[
['health','Health','The Everyday Reset','Small rituals for a healthier routine.','#546655',24,'Habit reflection, daily routines and personal wellness goals.'],
['sleep','Sleep','The Quiet Hours','Make space for a more restful evening.','#49536b',24,'Evening reflection, sleep diary and wind-down planning.'],
['mindset','Mindset','A Mind in Motion','A more deliberate way to meet each day.','#875f4e',26,'Thought prompts, perspective shifts and values reflection.'],
['fitness','Fitness','The Stronger Self','Build a sustainable movement routine.','#3f524e',26,'Movement log, progress reflection and recovery planning.'],
['nutrition','Nutrition','Nourish, Simply','Plan meals with clarity and flexibility.','#a07b52',24,'Meal ideas, grocery planning and mindful eating prompts.'],
['focus','Focus','The Art of Attention','Protect time for meaningful work.','#353b43',25,'Distraction log, focus sessions and priority planning.'],
['stress','Stress Management','Room to Breathe','Create room for reflection and rest.','#7d7265',24,'Stress awareness, boundaries and relaxation prompts.'],
['habits','Habit Building','One Small Thing','Turn intentions into repeatable actions.','#a16f5c',25,'Habit tracking, weekly review and small-step goals.'],
['gratitude','Gratitude','The Good in Today','Notice the moments worth keeping.','#8a7865',22,'Gratitude prompts, meaningful moments and reflection.'],
['growth','Personal Growth','The Next Chapter','Make a little progress every day.','#5d5364',27,'Values, personal goals and monthly reflection.']];
const products=[...topics.map((t,i)=>({id:t[0],category:'Wellness books',topic:t[1],name:t[2],tag:t[3],color:t[4],price:t[5],desc:t[6],stock:12+i,kind:'Guided book',pages:144,format:'A5 hardcover'})),
{id:'weekly',category:'Planners',topic:'Productivity',name:'The Weekly Edit',tag:'A week with intention.',color:'#314c40',price:34,desc:'Weekly priorities, time blocks and reflection.',stock:20,kind:'Planner',pages:192,format:'A5 hardcover'},
{id:'daily',category:'Planners',topic:'Productivity',name:'Day by Day',tag:'A little structure for every day.',color:'#6c4b43',price:39,desc:'Daily priorities, schedule and notes.',stock:14,kind:'Planner',pages:224,format:'A5 hardcover'},
{id:'journal',category:'Journals',topic:'Reflection',name:'Open Pages',tag:'Space for everything unsaid.',color:'#686354',price:24,desc:'An unstructured ruled journal for writing and reflection.',stock:16,kind:'Journal',pages:160,format:'A5 hardcover'},
{id:'digital',category:'Digital',topic:'Productivity',name:'The Digital Week',tag:'A printable weekly planning system.',color:'#4f6265',price:14,desc:'A sample downloadable weekly planner PDF.',stock:999,kind:'Digital',pages:1,format:'PDF'},
{id:'gift',category:'Gifts',topic:'Gifting',name:'The Ritual Set',tag:'A thoughtful gift for a new chapter.',color:'#8a6a4a',price:69,desc:'Sample bundle of the Weekly Edit, Open Pages and a gift note.',stock:8,kind:'Bundle',pages:null,format:'Gift bundle'}];
if(typeof module!=='undefined')module.exports={products,topics};
