// Shared catalogue for the main site and the 3D try-on page.
// collection > segment > items. imgs: the item's photos (first one is the cover).
// Try-on: run tools/make_cutouts.py after adding or changing photos; it saves a background-free
// cut-out of each item's first photo to images/cutouts/. 'wear' says how the try-on may use it:
// 'full' (whole look only), 'top', 'bottom', or 'both' (its top half and bottom half can be mixed).
// 'waist' is where the top garment ends and the bottom one shows (e.g. a jacket's hem), from 0 (top of the cut-out) to 1 (bottom); default 0.47.
var U=function(id){return 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=900&q=80'};
var CAT={
 groom:[{seg:'Sherwanis',desc:'Embroidered sherwanis for the stage, with turbans and stoles.',items:[
   {name:'Embroidered sherwani',sub:'With turban and stole',imgs:[U('1760080838961-4208536db385')],wear:'full'},
   {name:'Royal blue sherwani',sub:'Bandhgala collar, gold work',imgs:[U('1785613590152-63d713bc94b4')],wear:'full'},
   {name:'Ivory sherwani',sub:'For the wedding day',imgs:[U('1599462616558-2b75fd26a283')],wear:'full'}]},
  {seg:'Suits & blazers',desc:'Double-breasted and three-piece suits for the reception.',items:[
   {name:'Black double-breasted suit',sub:'For the reception',imgs:[U('1795642106321-e4e0044cdbd7')],wear:'top',waist:.8},
   {name:'Three-piece suit',sub:'Black, slim fit',imgs:[U('1789141578724-d4cc015247e9')],wear:'both',waist:.47}]}],
 bride:[{seg:'Bridal lehengas',desc:'Full-flare lehengas with dupattas, in reds and maroons.',items:[
   {name:'Maroon velvet lehenga',sub:'Gold embroidery, dupatta',imgs:[U('1792611962189-df6a018d7037')],wear:'both',waist:.38},
   {name:'Red and gold lehenga',sub:'Full flare',imgs:[U('1721324807083-e9ddaa99310e')],wear:'top',waist:.74},
   {name:'Dark red lehenga',sub:'Heavy embroidery',imgs:[U('1792611613535-c1f9fbefedd1')],wear:'full'}]},
  {seg:'Nikah gowns',desc:'Gowns with veils for the nikah.',items:[
   {name:'Nikah gown',sub:'With veil',imgs:[U('1792519605248-224d969bd90d')],wear:'full'}]}],
 friends:[{seg:'Matching suits',desc:'One suit for the whole gang, in a run of sizes.',items:[
   {name:'Grey suits',sub:'Run of sizes',imgs:[U('1664646326780-e67cf77a24d1')],tryon:false},
   {name:'White sets',sub:'Run of sizes',imgs:[U('1766104804285-66867659f8a3')],tryon:false},
   {name:'Blue suits',sub:'Run of sizes',imgs:[U('1581704796812-e718e27d2f35')],tryon:false}]},
  {seg:'Kurta sets',desc:'Kurtas and shirts matched to the groom\'s colours.',items:[
   {name:'Matched to the groom',sub:'Kurtas or shirts in his colours',imgs:[U('1694394181749-50dcca5463d7')],tryon:false}]}],
 cars:[{seg:'Decorated cars',desc:'Flowers and ribbons in your wedding colours.',items:[
   {name:'Decorated sedan',sub:'White, roses and ribbons',imgs:[U('1790845160661-f04a7c11c13f')],tryon:false},
   {name:'Black luxury car',sub:'Red and white flowers',imgs:[U('1760110885805-273b5bf5e50b')],tryon:false}]}],
 ornaments:[{seg:'Necklace sets',desc:'Complete sets, so every piece matches.',items:[
   {name:'Antique ruby',sub:'Necklace and earrings',imgs:['sprite:0,0']},
   {name:'Antique blush',sub:'Necklace and earrings',imgs:['sprite:1,0']},
   {name:'Silver ruby drops',sub:'Necklace and earrings',imgs:['sprite:0,1']},
   {name:'Mint and silver',sub:'Necklace, earrings, maang tikka',imgs:['sprite:1,1']}]},
  {seg:'Chokers & tikka',desc:'Chokers paired with maang tikka.',items:[
   {name:'Gold drop choker',sub:'Choker and maang tikka',imgs:['sprite:0,2']},
   {name:'Rose stone',sub:'Necklace and maang tikka',imgs:['sprite:1,2']}]}]
};
