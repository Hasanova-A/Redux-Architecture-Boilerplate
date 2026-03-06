export const productAddAction=({id, title, price, discount, category})=>({

    type: "ADD_PRODUCT",
    product: {
        id,
        title,
        price,
        discount,
        category
    }
})


export const productDelete=(id)=>({

    type: "DELETE_PRODUCT",
    product: {
        id
    }
})