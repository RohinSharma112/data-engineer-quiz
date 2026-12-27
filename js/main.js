home('subjects');
/* first visit: ask straight away; a skipped prompt comes back when a quiz is started */
if(!player)askName('What is your name?','Continue',()=>home());
