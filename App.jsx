import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable } from 'react-native';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('');

  const fetchProducts = async () => {
    try {
      let response = null;
      if (category === '') {
        response = await fetch('https://api.sampleapis.com/coffee/hot');
      } else {
        response = await fetch(`https://api.sampleapis.com/coffee/${category.toLowerCase()}`);
      }
      const data = await response.json();
      setProducts(data);
    } catch (e) {
      console.log(e);
    }
  };

  const searchFun = (value) => {
    setSearchQuery(value);
    setFilteredProducts(
      products.filter((item) =>
        item.title.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  useEffect(() => {
    fetchProducts();
  }, [category]);

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredProducts([]);
    }
  }, [searchQuery]);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Products</Text>

      {/* Search Input */}
      <TextInput
        placeholder="Search coffee"
        value={searchQuery}
        onChangeText={searchFun}
      />

      {/* Category Buttons */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 10 }}>
        {['Hot', 'Cappuccino', 'Machiato', 'Latte', 'Americano'].map((cat) => (
          <Pressable key={cat} onPress={() => setCategory(cat)}>
            <Text style={{ margin: 5 }}>{cat}</Text>
          </Pressable>
        ))}
      </View>

      {/* Product List */}
      <FlatList
        data={filteredProducts.length > 0 ? filteredProducts : products}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 5 }}>
            <Text>{item.title}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>Loading...</Text>}
      />
    </View>
  );
};

export default Products;