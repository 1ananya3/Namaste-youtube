# Namaste-youtube

# Debouncing
//make an api call after every key press
    //but if the difference between 2 api calls is <200ms
    //decline the api call
   /*
    * key - i
    * render the component 
    * useEffect()
    * start timer -> make a api call after 200ms
    * 
    * key -ip
    * re-render the component(it destroys the component(useEffect return method) and render it once again)
    * useEffect() Will it call useEfffect? yes, beacuse we depend on searchQuery
    * start timer -> make a api call after 200ms . 
    * is this same timer or new timer? it is a new timer 
    * just like searchquery we can update this because it is new variable evrytime its re rendering 
    * /

# Cache-(if i dont structue my cache well i will be doing bag api call)
Suppose I store my search result like inside an array - what is the time complexity to search an array-O(n)
[

]
tc of array.indexOf() - O(n) [i,ip,iph,ipho,iphon,iphone]
{
    i:
    ip:
    iph:
    ipho:
    iphone
} what if I make an object how much time does it take? -> O(1) (object,hashmap,map)
new Map()- searching inside object (set also)