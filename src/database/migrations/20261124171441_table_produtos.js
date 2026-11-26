/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function up(knex) {
    return knex.schema.createTable('produtos', function (table) {
        table.increments();
        table.string('nome');
        table.float('preco',5,2);
        table.timestamps();
    });

};


/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
export function down(knex) {
    return knex.schema.dropTable('produtos');
  
};
