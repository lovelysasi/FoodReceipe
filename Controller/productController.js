const products = [
  {
    id: 1,
    name: "Vegetable Fried Rice",
    ingredients: [
      "2 cups cooked rice",
      "1 carrot",
      "1/2 cup peas",
      "1 onion",
      "2 tbsp soy sauce",
      "1 tbsp oil"
    ],
    procedure: "Heat oil, sauté vegetables, add rice and soy sauce, mix well, and serve hot.",
    duration: "20 minutes"
  },
  {
    id: 2,
    name: "Masala Maggi",
    ingredients: [
      "1 packet Maggi noodles",
      "1½ cups water",
      "1 onion",
      "1 tomato",
      "Maggi tastemaker"
    ],
    procedure: "Boil water, add noodles and tastemaker, mix in vegetables, cook for 5 minutes, and serve.",
    duration: "10 minutes"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    ingredients: [
      "500g chicken",
      "2 cups basmati rice",
      "1 onion",
      "Biryani masala",
      "Curd",
      "Oil"
    ],
    procedure: "Marinate chicken, cook rice separately, layer rice and chicken, and cook on low heat until done.",
    duration: "1 hour"
  },
  {
    id: 4,
    name: "Chocolate Cake",
    ingredients: [
      "2 cups flour",
      "1 cup sugar",
      "1/2 cup cocoa powder",
      "2 eggs",
      "1 cup milk",
      "1 tsp baking powder"
    ],
    procedure: "Mix all ingredients, pour into a cake tin, bake at 180°C for 35 minutes, then cool and serve.",
    duration: "45 minutes"
  }
];
export const getProducts=(req,res)=>{
    res.status(200).json({data:products})

};


export const updateProduct=(req,res)=>{

    const productId=req.params.id;
    const{name,ingredients,procedure,duration}= req.body;
    const index=products.findIndex((ele)=>ele.id==productId);
    if(index ===-1){
        return res.status(404).json({message: "product not found"});
    }

    products[index].name=name;
    products[index].ingredients=ingredients;
    products[index].procedure=procedure;
    products[index].duration=duration;
    res.status(200).json({message:"product updated", data:products[index]});
}

export const deleteProduct=(req,res)=>{
    const productId=req.params.id;
    const index=products.findIndex(ele=>ele.id==productId);
    if(index===-1){
          return res.status(404).json({message: "product not found"});
    }
    products.splice(index,1);
    res.status(200).json({message:"product delete success"});
}

export const createProduct=(req,res)=>{
      const {name,ingredients,procedure,duration} =req.body;
    const newProduct ={
        id:products.length+1,
        name:name,
        ingredients:ingredients,
        procedure:procedure,
        duration:duration,
    };
    products.push(newProduct);
    res.status(200).json({message:"added",data:newProduct})

}

export const getId=(req,res)=>{
    const productId= req.params.id;
   // console.log("productId",productId);
    
   const productDetail = products.find((ele)=>ele.id==productId)

   if(!productDetail){
    res.status(404).json({message:"not found"});
   }

  res.status(200).json({message:" product id founded",data:productDetail});

};