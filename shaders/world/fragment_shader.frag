#version 330

in float vertex_height;
flat in int vertex_type;
in vec2 vertex_texture_coordinates;
flat in vec3 vertex_normal;

out vec4 color;

void main()
{
    if (vertex_height > 0.05) {
        if (vertex_normal.y >= 0.9) {
            // Green plains
            vec4 material_color = vec4(0.23, 0.37, 0.07, 1);
            color = material_color;
        } else if (vertex_normal.y >= 0.8) {
            // Brown mountain
            vec4 material_color = vec4(0.28, 0.25, 0.23, 1);
            color = material_color;
        } else if (vertex_normal.y >= 0) {
            // Grey mountain
            vec4 material_color = vec4(0.15, 0.15, 0.15, 1);
            color = material_color;
        } else {
            color = vec4(0, 0, 0, 1);
        }
    } else {
        // Yellow beach
        vec4 material_color = vec4(1, 0.92, 0.67, 1);
        color = material_color;
    }
}
