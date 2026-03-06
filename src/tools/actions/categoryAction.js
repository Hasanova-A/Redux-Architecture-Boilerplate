export const categoryAddAction=({id, title})=>({

    type: "ADD_CATEGORY",
    category: {
        id,
        title
    }
})


export const categorytDelete=(id)=>({

    type: "DELETE_CATEGORY",
    category: {
        id
    }
})